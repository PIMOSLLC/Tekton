//! `tekton` — the Phoenix Tekton blueprint engine on the command line.
//!
//! Headless by design (a build host may have no GUI): everything testable without
//! a GUI lives here. Exit codes are CI-friendly — lint and validate return 1 on
//! failures, render returns 1 on validation/lint errors (an inaccessible theme
//! refuses to render, mirroring the library contract).
//!
//! Render accepts three output axes: `standalone` (the interactive HTML
//! artifact), `pdf` (the print edition, printed by a headless engine over the
//! same standalone page), and `json` (the structured document layer for
//! pipelines and the PIN payload). The core stays pure: the PDF axis is the
//! CLI's orchestration of an external print engine, never engine code.
//!
//! Visual testing path (documented in the repo AGENTS.md):
//!   tekton render fixtures/agentic-ai-ecommerce.yaml
//!   cd <output-dir> && python3 -m http.server 6041
//!   -> open http://<this-host>:6041/agentic-ai-ecommerce-standalone.html in any browser

use blueprint_core::{Document, Format};
use clap::{Parser, Subcommand};
use std::path::{Path, PathBuf};
use std::process::ExitCode;

#[derive(Parser)]
#[command(
    name = "tekton",
    version,
    about = "Phoenix Tekton blueprint engine CLI — render, lint, and validate interactive service blueprints"
)]
struct Cli {
    #[command(subcommand)]
    command: Commands,
}

#[derive(Subcommand)]
enum Commands {
    /// Render a blueprint document to HTML, PDF, or JSON
    Render {
        /// Input document (YAML or JSON — YAML is a JSON superset, so both parse)
        input: PathBuf,
        /// Output file (default: <input-stem>-<suffix> next to the input)
        #[arg(short, long)]
        output: Option<PathBuf>,
        /// Output format: standalone (interactive HTML, full page), pdf (the
        /// print edition, printed over the standalone page by a headless
        /// engine), or json (the structured document layer)
        #[arg(short = 'f', long, default_value = "standalone")]
        format: String,
    },
    /// Lint the document's theme against WCAG 2.2 (exits 1 on AA failures)
    Lint {
        /// Input document
        input: PathBuf,
        /// Emit machine-readable JSON (still exits 1 on AA failures)
        #[arg(long)]
        json: bool,
    },
    /// Validate document structure (exits 1 on errors)
    Validate {
        /// Input document
        input: PathBuf,
    },
}

fn main() -> ExitCode {
    let cli = Cli::parse();
    match cli.command {
        Commands::Render {
            input,
            output,
            format,
        } => cmd_render(&input, output, &format),
        Commands::Lint { input, json } => cmd_lint(&input, json),
        Commands::Validate { input } => cmd_validate(&input),
    }
}

fn load(input: &Path) -> Result<Document, String> {
    let text = std::fs::read_to_string(input)
        .map_err(|e| format!("cannot read {}: {e}", input.display()))?;
    Document::from_yaml(&text).map_err(|e| format!("not a valid blueprint document: {e}"))
}

/// The render output axis. `Standalone` and `Json` are engine-produced (the
/// rendered page and the structured document); `Pdf` is the CLI's print pass
/// over the standalone page.
enum RenderFormat {
    Standalone,
    Pdf,
    Json,
}

fn parse_render_format(s: &str) -> Result<RenderFormat, String> {
    match s {
        "standalone" => Ok(RenderFormat::Standalone),
        "pdf" => Ok(RenderFormat::Pdf),
        "json" => Ok(RenderFormat::Json),
        other => Err(format!(
            "unknown format {other:?} — expected standalone, pdf, or json (the CMS fragment format was removed at the public cut)"
        )),
    }
}

fn cmd_render(input: &Path, output: Option<PathBuf>, format: &str) -> ExitCode {
    let fmt = match parse_render_format(format) {
        Ok(f) => f,
        Err(e) => return fail(e),
    };
    let doc = match load(input) {
        Ok(d) => d,
        Err(e) => return fail(e),
    };
    match fmt {
        RenderFormat::Standalone => render_standalone(&doc, &input, output),
        RenderFormat::Pdf => render_pdf(&doc, &input, output),
        RenderFormat::Json => render_json(&doc, &input, output),
    }
}

fn render_standalone(doc: &Document, input: &Path, output: Option<PathBuf>) -> ExitCode {
    let html = match blueprint_core::render::render(doc, Format::Standalone) {
        Ok(h) => h,
        Err(e) => return fail(e.to_string()),
    };
    let out = match output {
        Some(o) => o,
        None => default_output(input, "standalone", "html"),
    };
    if let Err(e) = std::fs::write(&out, &html) {
        return fail(format!("cannot write {}: {e}", out.display()));
    }
    println!("wrote {} ({} bytes)", out.display(), html.len());
    println!("serve + view: cd into the output dir, `python3 -m http.server 6041`,");
    println!("then open the file from any LAN browser.");
    ExitCode::SUCCESS
}

fn render_json(doc: &Document, input: &Path, output: Option<PathBuf>) -> ExitCode {
    // The structured layer is the document itself; only structural validation
    // gates it (the same bar the studio's SAVE JSON clears).
    let validation = blueprint_core::validate::validate(doc);
    if !validation.is_ok() {
        for issue in validation.errors() {
            eprintln!("[error] {}", issue.message);
        }
        eprintln!("the structured layer refuses a structurally invalid document — run `tekton validate {input}` for the full report", input = input.display());
        return ExitCode::FAILURE;
    }
    let out = match output {
        Some(o) => o,
        None => default_output(input, "document", "json"),
    };
    let json = match serde_json::to_string_pretty(doc) {
        Ok(j) => j,
        Err(e) => return fail(format!("cannot serialize: {e}")),
    };
    if let Err(e) = std::fs::write(&out, &json) {
        return fail(format!("cannot write {}: {e}", out.display()));
    }
    println!(
        "wrote {} ({} bytes, structured json round-trips to load)",
        out.display(),
        json.len()
    );
    ExitCode::SUCCESS
}

/// Headless print engines, in discovery order. `TEKTON_PDF_BROWSER` wins
/// outright (point it at any Chromium-family binary or wrapper script).
const PRINT_ENGINE_CANDIDATES: [&str; 4] = [
    "chromium",
    "chromium-browser",
    "google-chrome-stable",
    "google-chrome",
];

/// Find a headless-capable browser: the env override if it resolves, else the
/// first candidate on PATH.
fn find_print_engine() -> Option<PathBuf> {
    if let Ok(explicit) = std::env::var("TEKTON_PDF_BROWSER") {
        if let Some(found) = which(&explicit) {
            return Some(found);
        }
        // A direct path that is not on PATH still works if it exists on disk.
        let p = PathBuf::from(&explicit);
        if p.exists() {
            return Some(p);
        }
        return None;
    }
    PRINT_ENGINE_CANDIDATES
        .iter()
        .find_map(|c| which(c))
        .map(PathBuf::from)
}

/// Minimal PATH lookup (no external `which` dependency).
fn which(cmd: &str) -> Option<PathBuf> {
    std::env::var_os("PATH").and_then(|paths| {
        std::env::split_paths(&paths)
            .map(|dir| dir.join(cmd))
            .find(|p| p.is_file())
    })
}

fn render_pdf(doc: &Document, input: &Path, output: Option<PathBuf>) -> ExitCode {
    // The gate runs first, exactly as for HTML: an inaccessible theme refuses
    // to print. The standalone page is the print input, so render() carries
    // both structural validation and the WCAG lint.
    let html = match blueprint_core::render::render(doc, Format::Standalone) {
        Ok(h) => h,
        Err(e) => return fail(e.to_string()),
    };
    let out = match output {
        Some(o) => o,
        None => default_output(input, "standalone", "pdf"),
    };
    let engine = match find_print_engine() {
        Some(e) => e,
        None => {
            return fail(
                "no headless print engine found — install chromium (or set \
                 TEKTON_PDF_BROWSER to a Chromium-family binary); the no-build \
                 route is `tekton render -f standalone` and print to PDF from \
                 any browser",
            );
        }
    };
    // Stage the standalone page in a temp file for the print pass.
    let staging = std::env::temp_dir().join(format!(
        "tekton-print-{}-standalone.html",
        std::process::id()
    ));
    if let Err(e) = std::fs::write(&staging, &html) {
        return fail(format!("cannot stage the print page: {e}"));
    }
    let status = std::process::Command::new(&engine)
        .args([
            "--headless",
            "--disable-gpu",
            "--no-sandbox",
            "--print-to-pdf-no-header",
        ])
        .arg(format!("--print-to-pdf={}", out.display()))
        .arg(&staging)
        .status();
    let _ = std::fs::remove_file(&staging);
    match status {
        Ok(s) if s.success() => {
            let bytes = std::fs::metadata(&out).map(|m| m.len()).unwrap_or(0);
            if bytes == 0 {
                return fail(format!(
                    "{} produced no file for {}",
                    engine.display(),
                    out.display()
                ));
            }
            println!(
                "wrote {} ({bytes} bytes, printed by {})",
                out.display(),
                engine.display()
            );
            println!("the print edition is the standalone page's print stylesheet: same content, paper layout.");
            ExitCode::SUCCESS
        }
        Ok(_) => fail(format!(
            "{} failed to print (see its output above)",
            engine.display()
        )),
        Err(e) => fail(format!("cannot launch {}: {e}", engine.display())),
    }
}

fn cmd_lint(input: &Path, json: bool) -> ExitCode {
    let doc = match load(input) {
        Ok(d) => d,
        Err(e) => return fail(e),
    };
    // Structural errors block linting — malformed hexes would poison the contrast math.
    let validation = blueprint_core::validate::validate(&doc);
    if !validation.is_ok() {
        for issue in validation.errors() {
            eprintln!("[error] {}", issue.message);
        }
        return ExitCode::FAILURE;
    }
    let report = match blueprint_core::lint::lint(&doc) {
        Ok(r) => r,
        Err(e) => return fail(e),
    };
    let failures = report.aa_failures().len();
    let summary = if failures == 0 {
        format!(
            "{} pairs checked — theme passes WCAG AA",
            report.findings.len()
        )
    } else {
        format!("{failures} of {} pairs FAIL WCAG AA", report.findings.len())
    };
    if json {
        // Machine mode: stdout is PURE JSON (one parseable document); the human
        // summary goes to stderr so pipelines stay clean.
        let payload = serde_json::to_string_pretty(&report).expect("findings serialize");
        println!("{payload}");
        eprintln!("{summary}");
    } else {
        for f in &report.findings {
            let class = if f.large { "large" } else { "normal" };
            let aa = if f.aa { "AA ok" } else { "AA FAIL" };
            let aaa = if f.aaa { "AAA ok" } else { "AAA no" };
            let suggestion = f
                .suggestion
                .as_deref()
                .map(|s| format!(" (suggested fg: {s})"))
                .unwrap_or_default();
            println!(
                "{aa:>8}  {aaa:>7}  [{class:>5}]  {}: {} on {} = {:.2}:1{suggestion}",
                f.element, f.fg, f.bg, f.ratio
            );
        }
        println!("{summary}");
    }
    if failures == 0 {
        ExitCode::SUCCESS
    } else {
        ExitCode::FAILURE
    }
}

fn cmd_validate(input: &Path) -> ExitCode {
    let doc = match load(input) {
        Ok(d) => d,
        Err(e) => return fail(e),
    };
    let v = blueprint_core::validate::validate(&doc);
    for issue in &v.issues {
        let tag = match issue.severity {
            blueprint_core::validate::Severity::Error => "error",
            blueprint_core::validate::Severity::Warning => "warning",
        };
        println!("[{tag}] {}", issue.message);
    }
    if v.issues.is_empty() {
        println!(
            "valid: {} stages × {} lanes, {} cards, note present: {}",
            doc.stages.len(),
            doc.lanes.len(),
            doc.card_count(),
            doc.note.is_some()
        );
    }
    if v.is_ok() {
        ExitCode::SUCCESS
    } else {
        ExitCode::FAILURE
    }
}

fn default_output(input: &Path, suffix: &str, extension: &str) -> PathBuf {
    let stem = input
        .file_stem()
        .and_then(|s| s.to_str())
        .unwrap_or("blueprint");
    let dir = input
        .parent()
        .filter(|p| !p.as_os_str().is_empty())
        .map(Path::to_path_buf)
        .unwrap_or_default();
    dir.join(format!("{stem}-{suffix}.{extension}"))
}

fn fail(msg: impl std::fmt::Display) -> ExitCode {
    eprintln!("error: {msg}");
    ExitCode::FAILURE
}

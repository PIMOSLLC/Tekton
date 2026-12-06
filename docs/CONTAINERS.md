# The containers: run the studio and the CLI with Docker or Podman

Tekton ships as two container images the studio builds in one pass:

| Image | What is inside |
|---|---|
| `phoenix-tekton` (the tag matches the release) | The **studio** served on port 6041 *plus* the **`tekton` CLI**: the whole product, no GUI needed |
| `phoenix-tekton-dev` | The **build environment**: a full Rust + Node toolchain with the repository bind-mounted, for reading the source and reproducing every gate |

Both engines work identically. Podman is the first-class route (rootless by
default on Fedora, the host this project ships from); every command below
carries its Docker mirror. The container needs no network, no registry, and
no build step to run: the released **OCI archive.tar** is a portable image
file that either engine loads. That archive is the durable artifact by policy,
which is why every release page attaches it alongside the installers.

## First time with containers?

You need a container engine, then each command below runs anywhere.

- **Fedora Linux**: Podman is inbox, often preinstalled (`sudo dnf install
  podman` to be sure).
- **Other Linux**: `podman` from your distro's repos, or Docker Engine from
  [docs.docker.com](https://docs.docker.com/engine/install/).
- **macOS**: `brew install podman && podman machine init && podman machine
  start` (Podman), or Docker Desktop.
- **Windows**: `winget install RedHat.Podman` then `podman machine init &&
  podman machine start`, or Docker Desktop.

Verify with `podman --version` or `docker --version`. One vocabulary note:
containers run *images*; the `.tar` file below *is* an image in OCI format.

## Route A: run the released archive (no compiling)

This is the door for "just let me try it". You need two files from the
[GitHub Release page](https://github.com/PIMOSLLC/Tekton/releases) (or the
staged set in [`releases/README.md`](../releases/README.md)): the
`phoenix-tekton_<release>_oci.tar` image archive and `SHA256SUMS`. The file
name carries the release number; phoenix-tekton uses `0.5.0`, and the current
name is always on the release page.

**Verify, then load** (from the folder holding both files):

```sh
sha256sum -c SHA256SUMS
podman load -i phoenix-tekton_0.5.0_oci.tar
# Docker users: docker load -i phoenix-tekton_0.5.0_oci.tar
```

**Run the studio:**

```sh
podman run -d -p 6041:6041 --name tekton phoenix-tekton:0.5.0
# Docker users: docker run -d -p 6041:6041 --name tekton phoenix-tekton:0.5.0
#   → open http://localhost:6041
```

- `-d` runs it in the background; `-p 6041:6041` publishes the studio's port
  (left number is yours: if 6041 is busy, use `-p 6042:6041` and open :6042).
- Open **http://localhost:6041** and you are in the studio: welcome
  invitation, wizard, editor, preview, export.
- Stop it when done: `podman stop tekton && podman rm tekton`
  (`docker stop tekton && docker rm tekton`).
- Upgrading is the same three steps with the next release's tar (the loaded
  tag replaces or sits beside the old one; `podman images` shows what you
  have).

## Route B: build it from source

If you cloned the repository instead (the same `Dockerfile` ships with it):

```sh
podman build -t phoenix-tekton .
# Docker users: docker build -t phoenix-tekton .
```

The default build target is the runtime image (studio + CLI). Or use the
compose file, which also manages the container's restart policy:

```sh
podman compose up -d        # the studio on http://localhost:6041
# Docker users: docker compose up -d
```

Both commands build the same image the release pass builds and smoke-tests.

## The `tekton` CLI straight from the container

For headless use (scripts, CI, batch jobs) you never open port 6041: mount a
folder and run the `tekton` command inside. One-mount trick: put your
blueprint *in* the folder you mount, and the rendered artifact lands beside
it.

```sh
mkdir -p tekton-run && cp my-blueprint.yaml tekton-run/
podman run --rm -v ./tekton-run:/out:Z phoenix-tekton:0.5.0 \
  tekton render /out/my-blueprint.yaml -f standalone
# Docker users: docker run --rm -v ./tekton-run:/out phoenix-tekton:0.5.0 \
#   tekton render /out/my-blueprint.yaml -f standalone
#   → tekton-run/my-blueprint-standalone.html
```

Beyond the interactive page, the image prints PDFs (Chromium ships inside it)
and writes the structured JSON layer:

```sh
# the print edition (same content, paper layout)
podman run --rm -v ./tekton-run:/out:Z phoenix-tekton:0.5.0 \
  tekton render /out/my-blueprint.yaml -f pdf
# the structured layer (round-trips into the studio)
podman run --rm -v ./tekton-run:/out:Z phoenix-tekton:0.5.0 \
  tekton render /out/my-blueprint.yaml -f json
```

- `validate` and `lint` run the same way (the full command reference lives in
  [CLI.md](CLI.md)).
- Exit codes are the contract: a theme failing the WCAG AA gate exits 1, so a
  pipeline can gate on it.
- The trailing `:Z` is Podman's SELinux relabel for the mount (Fedora and
  other SELinux hosts need it); Docker ignores the suffix, which is why the
  mirror simply drops it.
- On macOS/Windows, `./tekton-run` is a host path your engine understands
  (Podman machine and Docker Desktop both map it).

## The devtool door: see how it was all built

The `phoenix-tekton-dev` image is the project's own build environment: a
pinned Rust + Node toolchain, the whole test battery available, and the
repository bind-mounted so edits on your host are live inside. The compose
`dev` profile builds it on first request:

```sh
podman compose --profile dev up dev
# Docker users: docker compose --profile dev up dev
```

Then step inside from another terminal and you are holding the entire build:

```sh
podman exec -it $(podman ps -q --filter name=dev) bash
# Docker users: docker exec -it $(docker ps -q --filter name=dev) bash
#   (working directory /work = this repository)
cargo test --workspace     # the engine battery
npm run dev                # the studio, live-reloading on :6041
```

This is the honest answer to "how was it built": same `Dockerfile`, same
compose file, same gates any contributor runs. The release pass
(`scripts/release.sh`) runs its containers and smokes from exactly this
toolchain.

## Which door when

| You want | Door |
|---|---|
| Try the studio quickly | Route A (load + run) |
| Run the studio permanently | Route A or B + the compose restart policy |
| Render blueprints in a script or CI | The CLI one-mount run |
| Read the source, run the tests, rebuild everything | The devtool door |
| The desktop app instead | The installers: [releases/README.md](../releases/README.md) |

## Troubleshooting, the three classics

- **Port already in use**: change the *left* number (`-p 6042:6041`) and open
  :6042.
- **Permission denied on a mounted folder (Podman on Fedora)**: keep the
  `:Z`; it relabels the folder for the container.
- **"image not found" after `load`**: `podman images` / `docker images`
  shows the exact tag the archive carries; run that tag.

More: the container commands in context live in [CLI.md](CLI.md), the staged
files and their checksums in [releases/README.md](../releases/README.md), and
the desktop installers for Windows/Fedora/portable Linux in the
[GitHub Release page](https://github.com/PIMOSLLC/Tekton/releases).

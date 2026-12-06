/**
 * openPrintableCopy — the Save-as PDF route: the saved copy IS the print
 * edition, so the browser's own print dialog (with the artifact's print
 * stylesheet) is the engine. The standalone page is staged in a hidden
 * iframe; the dialog the author gets offers "Save as PDF" as a first-class
 * destination, with the document name suggested by the artifact's title.
 *
 * No headless engine, no client-side PDF writer: the same print stylesheet
 * the CLI's `render -f pdf` prints through, and the same artifact whose
 * zero-external-request rule keeps the pass network-free.
 */

interface PrintHandle {
  /** The staged iframe — tests assert on it; the caller owns nothing. */
  root: HTMLElement;
}

export function openPrintableCopy(name: string, html: string, doc: Document = window.document): PrintHandle {
  const root = doc.createElement('div');
  root.setAttribute('data-print-copy', name);
  root.setAttribute('aria-hidden', 'true');
  root.style.position = 'fixed';
  root.style.inset = '0';
  root.style.zIndex = '-1';
  root.style.pointerEvents = 'none';
  root.style.opacity = '0';
  const frame = doc.createElement('iframe');
  frame.title = 'Print preview';
  frame.style.width = '100%';
  frame.style.height = '100%';
  root.appendChild(frame);
  doc.body.appendChild(root);
  const blob = new Blob([html], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  const win = frame.contentWindow;
  frame.addEventListener('load', () => {
    try {
      // The suggested filename rides the artifact's document title.
      if (frame.contentDocument) {
        frame.contentDocument.title = name.replace(/\.(pdf|html)$/i, '') || name;
      }
      win?.focus();
      win?.print();
    } catch {
      /* a cross-context print refusal leaves the copy page open for Ctrl+P */
    }
    // The blob URL is revoked once the dialog is dismissed; a generous
    // delay keeps the source alive for slow print dialogs.
    window.setTimeout(() => {
      URL.revokeObjectURL(url);
      root.remove();
    }, 120_000);
  });
  frame.src = url;
  return { root };
}

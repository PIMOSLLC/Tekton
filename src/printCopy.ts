/**
 * openPrintableCopy — the Save-as PDF route: the saved copy IS the print
 * edition, so the browser's own print dialog (with the artifact's print
 * stylesheet) is the engine. The standalone page is staged in a hidden
 * iframe (srcdoc: zero fetches, the artifact's zero-request rule honored);
 * the dialog the author gets offers "Save as PDF" as a first-class
 * destination, with the document name suggested by the artifact's title.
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
  const win = frame.contentWindow;
  const onAfterPrint = () => root.remove();
  frame.addEventListener('load', () => {
    try {
      // The suggested filename rides the artifact's document title.
      if (frame.contentDocument) {
        frame.contentDocument.title = name.replace(/\.(pdf|html)$/i, '') || name;
      }
      if (win) win.addEventListener('afterprint', onAfterPrint);
      win?.focus();
      win?.print();
      // Some engines return from print() without firing afterprint (and the
      // author may still be choosing): the stage persists; Esc-safe either
      // way. Give print a beat, then re-clean on 'afterprint' only.
    } catch {
      /* a cross-context print refusal leaves the copy page open for Ctrl+P */
    }
  });
  frame.setAttribute('srcdoc', html);
  return { root };
}

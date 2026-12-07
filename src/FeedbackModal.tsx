/**
 * FeedbackModal — the studio's feedback door (the rail's Send Feedback): two
 * choices that send NOTHING from the app — the user's mail app or the public
 * tracker. The blueprint never leaves the box; the studio attaches only the
 * version and its host mode so the note starts useful.
 */
import { ModalCard } from './ModalCard';

const FEEDBACK_EMAIL = 'info@phoenixinceptionsmediallc.com';
export const ISSUES_URL = 'https://github.com/PIMOSLLC/Tekton/issues';

/** The prefilled subject: version + host mode, nothing else. */
export function feedbackSubject(version: string, hostMode: string): string {
  return `Phoenix Tekton ${version} · ${hostMode} — feedback`;
}

export function feedbackMailto(version: string, hostMode: string): string {
  const subject = encodeURIComponent(feedbackSubject(version, hostMode));
  const body = encodeURIComponent(
    `Studio: Phoenix Tekton ${version} (${hostMode})\n\nWhat worked, what didn't, what should exist:\n\n`,
  );
  return `mailto:${FEEDBACK_EMAIL}?subject=${subject}&body=${body}`;
}

export interface FeedbackModalProps {
  open: boolean;
  onClose(): void;
}

export function FeedbackModal({ open, onClose }: FeedbackModalProps) {
  if (!open) return null;
  const version = __APP_VERSION__;
  const hostMode = isPinLike() ? 'Nexus' : 'standalone';

  return (
    <ModalCard labelledBy="feedback-modal-title" onEscape={onClose} cardClassName="max-w-md">
      <div className="p-6">
        <h2 id="feedback-modal-title" className="text-sm font-bold text-gray-200 mb-1">
          Send feedback
        </h2>
        <p className="text-[11px] text-gray-500 mb-5">
          Your blueprint never leaves the box. Pick the door — the studio
          pre-fills the version so the note starts useful.
        </p>

        <div className="flex flex-col gap-2.5">
          <a className="fb-door" href={feedbackMailto(version, hostMode)} data-testid="feedback-email">
            <span className="fb-door-ic" aria-hidden="true">
              ✉
            </span>
            <span className="min-w-0">
              <b className="block text-[11px] font-bold uppercase tracking-tight text-gray-200">
                Email the studio
              </b>
              <span className="block text-[10px] text-gray-500 leading-relaxed">
                Your mail app opens with the subject pre-filled — add your own story.
              </span>
            </span>
          </a>
          <a
            className="fb-door"
            href={ISSUES_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="feedback-tracker"
          >
            <span className="fb-door-ic" aria-hidden="true">
              ◈
            </span>
            <span className="min-w-0">
              <b className="block text-[11px] font-bold uppercase tracking-tight text-gray-200">
                Open the public tracker
              </b>
              <span className="block text-[10px] text-gray-500 leading-relaxed">
                github.com/PIMOSLLC/Tekton/issues — the running record of what to
                fix, request, or build next.
              </span>
            </span>
          </a>
        </div>

        <div className="tk-update-kv" role="group" aria-label="What the note carries">
          <span className="font-mono text-[10px] tracking-widest text-gray-500">ATTACHED</span>
          <strong className="font-mono text-[10.5px] text-gray-200">
            version {version} · {hostMode} — nothing else
          </strong>
        </div>

        <div className="flex justify-end pt-4">
          <button
            type="button"
            onClick={onClose}
            className="py-2.5 px-4 border border-gray-600 text-gray-300 font-black uppercase tracking-widest text-[10px] rounded-xl hover:bg-gray-700 transition-all motion-reduce:transition-none"
          >
            Close
          </button>
        </div>
      </div>
    </ModalCard>
  );
}

function isPinLike(): boolean {
  return typeof window !== 'undefined' &&
    (window as unknown as Record<string, unknown>)['__PIN_HOST__'] === true;
}

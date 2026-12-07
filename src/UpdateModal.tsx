/**
 * UpdateModal — the check's one surface (rail-surfaced, never a boot popup):
 * what the build is, what the manifest says, and the doors — all manual.
 * The studio states the honesty up front: this look is the only network
 * call it ever makes, and a click here downloads nothing.
 */
import { ModalCard } from './ModalCard';
import type { UpdateManifest } from './platform/updateCheck';

export interface UpdateModalProps {
  open: boolean;
  /** checking | current | available — the check's phase at open time. */
  status: 'checking' | 'current' | 'available';
  /** The running build, e.g. "Build 0.5.0". */
  installedLabel: string;
  manifest: UpdateManifest | null;
  /** The manual door: the release page (available phasing). */
  onOpenRelease(): void;
  /** "Cancel": close now; the next boot check re-raises the light. */
  onCancel(): void;
  onClose(): void;
}

export function UpdateModal(props: UpdateModalProps) {
  if (!props.open) return null;
  const { status, manifest } = props;
  const available = status === 'available' && manifest !== null;

  return (
    <ModalCard labelledBy="update-modal-title" onEscape={props.onClose} cardClassName="max-w-md">
      <div className="p-6">
        <h2 id="update-modal-title" className="text-sm font-bold text-gray-200 mb-1">
          {status === 'checking' && 'Checking for updates…'}
          {status === 'current' && 'You\u2019re current'}
          {available && 'A new release is out'}
        </h2>

        {status === 'checking' && (
          <p className="text-[11px] text-gray-500 mb-5" role="status">
            One anonymous look at the release manifest…
          </p>
        )}

        {status === 'current' && (
          <p className="text-[11px] text-gray-500 mb-5" role="status">
            The studio checked the release manifest once: the only network call
            it ever makes. Nothing auto-downloads; nothing was sent.
          </p>
        )}

        {available && manifest && (
          <div
            className="tk-update-new"
            role="status"
            aria-label={`${manifest.version} released ${manifest.released}`}
          >
            <span className="font-mono text-xl font-bold text-brand-secondary tracking-widest" aria-hidden="true">
              {manifest.version}
            </span>
            <p className="text-[11px] text-gray-400 leading-relaxed">
              <strong className="text-gray-300">{manifest.released}</strong>: read the
              notes on the release page. Downloads stay{' '}
              <strong className="text-gray-300">manual</strong>: grab the exe or rpm
              there, or{' '}
              <code className="font-mono text-[10px] text-gray-200 bg-gray-900 border border-gray-700 rounded px-1.5 py-0.5">
                podman pull phoenix-tekton:latest
              </code>{' '}
              for containers.
            </p>
          </div>
        )}

        <div className="tk-update-kv" role="group" aria-label="Installed version">
          <span className="font-mono text-[10px] tracking-widest text-gray-500">INSTALLED</span>
          <strong className="font-mono text-[10.5px] text-gray-200">{props.installedLabel}</strong>
        </div>

        <div className="flex gap-2 items-center pt-4">
          {available && (
            <button
              type="button"
              onClick={props.onCancel}
              className="py-2.5 px-4 border border-gray-600 text-gray-300 font-black uppercase tracking-widest text-[10px] rounded-xl hover:bg-gray-700 transition-all motion-reduce:transition-none"
            >
              Cancel
            </button>
          )}
          <span className="flex-1" />
          {available && (
            <button
              type="button"
              onClick={props.onOpenRelease}
              className="py-2.5 px-4 border border-gray-600 text-gray-300 font-black uppercase tracking-widest text-[10px] rounded-xl hover:bg-gray-700 transition-all motion-reduce:transition-none"
            >
              View notes
            </button>
          )}
          <button
            type="button"
            onClick={props.onClose}
            className="py-2.5 px-4 text-white font-black uppercase tracking-widest text-[10px] rounded-xl shadow-lg bg-brand-secondary hover:brightness-110 transition-all active:scale-95 motion-reduce:transition-none motion-reduce:active:scale-100"
          >
            {available ? 'View release' : 'Close'}
          </button>
        </div>
      </div>
    </ModalCard>
  );
}

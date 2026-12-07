import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { UpdateModal } from './UpdateModal';

const MANIFEST = {
  version: '0.6.0',
  released: '2026-12-07',
  notesUrl: 'https://github.com/PIMOSLLC/Tekton/releases/tag/v0.6.0',
};

function renderModal(patch: Partial<Parameters<typeof UpdateModal>[0]> = {}) {
  const props: Parameters<typeof UpdateModal>[0] = {
    open: true,
    status: 'current',
    installedLabel: 'Build 0.5.0',
    manifest: null,
    onOpenRelease: vi.fn(),
    onSkip: vi.fn(),
    onClose: vi.fn(),
    ...patch,
  };
  render(<UpdateModal {...props} />);
  return props;
}

describe('UpdateModal — the check\u2019s one surface', () => {
  it('the current phase states the honesty: one look, nothing sent, nothing auto-downloaded', () => {
    renderModal({ status: 'current' });
    expect(screen.getByText('You\u2019re current')).toBeDefined();
    expect(screen.getByText(/the only network call\s*it ever makes/i)).toBeDefined();
    expect(screen.queryByText(/remind me on boot/i)).toBeNull();
  });

  it('the checking phase is an aria-live status, not a popup race', () => {
    renderModal({ status: 'checking' });
    expect(screen.getByText('Checking for updates…')).toBeDefined();
    expect(screen.getByRole('status')).toBeDefined();
  });

  it('the available phase names the version and keeps downloads manual', () => {
    renderModal({ status: 'available', manifest: MANIFEST });
    expect(screen.getByText('A new release is out')).toBeDefined();
    expect(screen.getByText('0.6.0')).toBeDefined();
    expect(screen.getByText(/manual/)).toBeDefined();
    expect(screen.getByRole('status').textContent).toContain('2026-12-07');
  });

  it('available carries the three doors: skip, notes, release', () => {
    const { onSkip, onOpenRelease } = renderModal({ status: 'available', manifest: MANIFEST });
    fireEvent.click(screen.getByText(/skip — remind me on boot/i));
    expect(onSkip).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByText(/view notes/i));
    expect(onOpenRelease).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByText(/view release/i));
    expect(screen.getByText('A new release is out')).toBeDefined();
  });

  it('Esc closes through the shared ModalCard chrome', () => {
    const { onClose } = renderModal({ status: 'current' });
    fireEvent.keyDown(screen.getByRole('dialog'), { key: 'Escape' });
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('closed renders nothing (the light on the footer carries the passive state)', () => {
    renderModal({ open: false });
    expect(screen.queryByRole('dialog')).toBeNull();
  });
});

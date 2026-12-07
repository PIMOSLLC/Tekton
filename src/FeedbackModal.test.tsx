import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { FeedbackModal, feedbackMailto, feedbackSubject, ISSUES_URL } from './FeedbackModal';

describe('FeedbackModal — the studio\u2019s feedback door', () => {
  it('the mail door prefills version + host mode in an encoded subject, body empty of content', () => {
    const href = feedbackMailto('0.5.0', 'standalone');
    expect(href.startsWith('mailto:info@phoenixinceptionsmediallc.com')).toBe(true);
    expect(decodeURIComponent(href)).toContain('subject=Phoenix Tekton 0.5.0 · standalone — feedback');
    expect(decodeURIComponent(href)).toContain('body=');
  });

  it('the subject carries nothing from the document', () => {
    expect(feedbackSubject('0.6.0', 'Nexus')).toBe('Phoenix Tekton 0.6.0 · Nexus — feedback');
    expect(feedbackSubject('0.6.0', 'Nexus')).not.toMatch(/blueprint|yaml|stage/i);
  });

  it('the two doors are the mail link and the public tracker', () => {
    render(<FeedbackModal open onClose={vi.fn()} />);
    const mail = screen.getByTestId('feedback-email');
    expect(mail.getAttribute('href')).toContain('mailto:info@phoenixinceptionsmediallc.com');
    const tracker = screen.getByTestId('feedback-tracker') as HTMLAnchorElement;
    expect(tracker.getAttribute('href')).toBe(ISSUES_URL);
    expect(tracker.getAttribute('rel')).toBe('noopener noreferrer');
    expect(tracker.getAttribute('target')).toBe('_blank');
  });

  it('the privacy line ships in the dialog, with the attached payload limited to version + mode', () => {
    render(<FeedbackModal open onClose={vi.fn()} />);
    expect(screen.getByText(/Never leaves the box/i)).toBeDefined();
    expect(screen.getByRole('group', { name: /what the note carries/i }).textContent)
      .toMatch(/version .* — nothing else/);
  });

  it('Esc and Close both hand the layer back', () => {
    const onClose = vi.fn();
    render(<FeedbackModal open onClose={onClose} />);
    fireEvent.keyDown(screen.getByRole('dialog'), { key: 'Escape' });
    expect(onClose).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByText(/close/i));
    expect(onClose).toHaveBeenCalledTimes(2);
  });

  it('closed renders nothing', () => {
    render(<FeedbackModal open={false} onClose={vi.fn()} />);
    expect(screen.queryByRole('dialog')).toBeNull();
  });
});

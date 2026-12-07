import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { StudioNav } from './StudioNav';

function renderNav(expanded: boolean, onToggle: () => void) {
  const view = render(
    <StudioNav
      expanded={expanded}
      onToggleExpanded={onToggle}
      openSection={null}
      terminalOpen={false}
      engineReady
      engineError={false}
      onToggleSection={() => {}}
      onFocusCanvas={() => {}}
      onToggleTerminal={() => {}}
      onNew={() => {}}
      onOpen={() => {}}
      onSave={() => {}}
      onSaveJson={() => {}}
      onSaveAs={() => {}}
      canSave
      onExport={() => {}}
      canExport
      onCheckUpdates={() => {}}
      onSendFeedback={() => {}}
    />,
  );
  return view;
}

describe('StudioNav — the icon-only rail (branding lives in the AppHeader)', () => {
  it('groups the workflow into labeled zones in workflow order', () => {
    renderNav(true, () => {});
    expect(screen.getByRole('group', { name: 'Document' })).toBeDefined();
    expect(screen.getByRole('group', { name: 'Author' })).toBeDefined();
    expect(screen.getByRole('group', { name: 'Ship' })).toBeDefined();
    expect(screen.getByRole('group', { name: 'Studio' })).toBeDefined();
    // the workflow order: Canvas leads Author; Lint leads Ship
    const nav = screen.getByRole('navigation', { name: 'Studio navigation' });
    const labels = [...nav.querySelectorAll('.tk-nav-group')].map((g) => {
      return ([...g.querySelectorAll('button')].map((b) => b.textContent) || []).join('|');
    });
    expect(labels[0]).toContain('New Blueprint');
    expect(labels[1]).toContain('Blueprint Canvas');
    expect(labels[1].indexOf('Blueprint Canvas')).toBeLessThan(labels[1].indexOf('Visual Architect'));
    expect(labels[2]).toContain('Contrast Lint');
    expect(labels[2].indexOf('Contrast Lint')).toBeLessThan(labels[2].indexOf('Export'));
  });

  it('group labels hide in the collapsed rail (no reflow)', () => {
    const { container } = renderNav(false, () => {});
    expect(container.querySelectorAll('.tk-nav-group-label').length).toBe(0);
  });

  it('carries no wordmark in either state — one brand bar, one brand mark', () => {
    renderNav(false, () => {});
    expect(screen.queryByText('TEKTON')).toBeNull();
    renderNav(true, () => {});
    expect(screen.queryByText('TEKTON')).toBeNull();
  });

  it('the anchor wears the Tekton mark as a component (var-inked) in both states', () => {
    const collapsed = renderNav(false, () => {});
    const collapsedMark = collapsed.container.querySelector('svg.tk-mark');
    expect(collapsedMark).not.toBeNull();
    // theme-aware ink: the mark's colors resolve from the theme tokens,
    // never baked hexes in the DOM
    expect(collapsedMark?.querySelector('path')).not.toBeNull();
    expect(collapsedMark?.innerHTML).toContain('tk-mark-ink');
    collapsed.unmount();
    const expanded = renderNav(true, () => {});
    expect(expanded.container.querySelector('svg.tk-mark')).not.toBeNull();
    expanded.unmount();
  });

  it('the collapsed anchor expands', () => {
    const toggle = vi.fn();
    renderNav(false, toggle);
    const collapsed = screen.getByLabelText('Expand navigation');
    expect(collapsed.getAttribute('aria-expanded')).toBe('false');
    fireEvent.click(collapsed);
    expect(toggle).toHaveBeenCalledOnce();
  });

  it('the expanded rail collapses from the same icon — no duplicate chevron or bottom link', () => {
    const toggle = vi.fn();
    renderNav(true, toggle);
    const expanded = screen.getByLabelText('Collapse navigation');
    expect(expanded.getAttribute('aria-expanded')).toBe('true');
    fireEvent.click(expanded);
    expect(toggle).toHaveBeenCalledOnce();
  });
});
describe('StudioNav — the Studio group (the update check + the feedback door)', () => {
  it('the group hosts the two studio doors in expanded form, after Ship', () => {
    const onCheck = vi.fn();
    const onFeedback = vi.fn();
    const view = render(
      <StudioNav
        expanded
        onToggleExpanded={() => {}}
        openSection={null}
        terminalOpen={false}
        engineReady
        engineError={false}
        onToggleSection={() => {}}
        onFocusCanvas={() => {}}
        onToggleTerminal={() => {}}
        onNew={() => {}}
        onOpen={() => {}}
        onSave={() => {}}
        onSaveJson={() => {}}
        onSaveAs={() => {}}
        canSave
        onExport={() => {}}
        canExport
        onCheckUpdates={onCheck}
        onSendFeedback={onFeedback}
      />,
    );
    fireEvent.click(screen.getByRole('button', { name: /check for updates/i }));
    expect(onCheck).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByRole('button', { name: /send feedback/i }));
    expect(onFeedback).toHaveBeenCalledTimes(1);
    expect(view.container.textContent).toContain('See if a new release is out');
    expect(view.container.textContent).toContain('Email or the public tracker');
  });

  it('a known newer release badges the check item; a quiet check carries no badge', () => {
    const base = {
      expanded: true,
      onToggleExpanded: () => {},
      openSection: null,
      terminalOpen: false,
      engineReady: true,
      engineError: false,
      onToggleSection: () => {},
      onFocusCanvas: () => {},
      onToggleTerminal: () => {},
      onNew: () => {},
      onOpen: () => {},
      onSave: () => {},
      onSaveJson: () => {},
      onSaveAs: () => {},
      canSave: true,
      onExport: () => {},
      canExport: true,
      onCheckUpdates: () => {},
      onSendFeedback: () => {},
    } as const;
    const withBadge = render(<StudioNav {...base} updateBadge="0.6.0" />);
    expect(withBadge.getByLabelText(/check for updates: update 0.6.0 available/i)).toBeDefined();
    withBadge.unmount();
    const quiet = render(<StudioNav {...base} />);
    expect(quiet.queryByLabelText(/update .* available/i)).toBeNull();
  });

  it('in the collapsed rail the doors keep title-case tooltips and no badge (no reflow)', () => {
    const view = render(
      <StudioNav
        expanded={false}
        onToggleExpanded={() => {}}
        openSection={null}
        terminalOpen={false}
        engineReady
        engineError={false}
        onToggleSection={() => {}}
        onFocusCanvas={() => {}}
        onToggleTerminal={() => {}}
        onNew={() => {}}
        onOpen={() => {}}
        onSave={() => {}}
        onSaveJson={() => {}}
        onSaveAs={() => {}}
        canSave
        onExport={() => {}}
        canExport
        onCheckUpdates={() => {}}
        onSendFeedback={() => {}}
        updateBadge="0.6.0"
      />,
    );
    expect(view.getByTitle('Check for Updates')).toBeDefined();
    expect(view.getByTitle('Send Feedback')).toBeDefined();
    expect(view.queryByLabelText(/update 0.6.0 available/i)).toBeNull();
  });
});

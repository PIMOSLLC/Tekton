import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { StatusFooter, type StatusItem } from './StatusFooter';
import { Clock } from 'lucide-react';

const item = (id: string, value: string): StatusItem => ({
  id,
  label: id,
  icon: Clock,
  led: 'success',
  value,
  tooltip: [`line for ${id}`],
});

describe('StatusFooter', () => {
  it('the footer carries the class hooks of the stacking contract — brand, context, and the lights pill', () => {
    render(
      <StatusFooter
        items={[item('autosave', '09:18:36 AM'), item('engine', 'WASM')]}
        brand="Phoenix Tekton · 2026 · Build 0.2.0"
        context="Portfolio case study · Future-state service design"
      />,
    );
    // The structure the stacking CSS anchors on: no inline height that could
    // clip a wrapped second row, the brand zone and its nowrap line, and the
    // content-hugging capsule right-anchored by the stylesheet (App.css).
    const footer = document.querySelector('.tk-status-footer') as HTMLElement;
    expect(footer).not.toBeNull();
    expect(footer.style.height).toBe(''); // no inline height — stacking stays possible
    expect(footer.querySelector('.tk-status-brand')).not.toBeNull();
    expect(footer.querySelector('.tk-status-brand > span')).not.toBeNull();
    expect(footer.querySelector('.tk-status-context')).not.toBeNull();
    const pill = footer.querySelector('.tk-status-indicators') as HTMLElement;
    expect(pill.querySelectorAll('.tk-status-item')).toHaveLength(2);
    // The wrap-safe divider: no separator spans inside the lights (a stacked
    // row never ends with a hanging "|"); the CSS hairline owns the rail.
    expect(pill.querySelector('.tk-status-sep')).toBeNull();
    // Every light is reachable and labelled (hover or keyboard focus).
    expect(screen.getByLabelText('autosave: 09:18:36 AM — status success')).toBeDefined();
    expect(screen.getByLabelText('engine: WASM — status success')).toBeDefined();
  });

  describe('the update light', () => {
    it('absent while the check is quiet — the capsule stays exactly the shipped lights', () => {
      render(<StatusFooter items={[item('engine', 'WASM')]} brand="b" />);
      expect(screen.queryByRole('listitem', { name: /update .* available/i })).toBeNull();
    });

    it('a known newer release raises one clickable, keyboard-reachable light', () => {
      const onClick = vi.fn();
      render(
        <StatusFooter
          items={[item('engine', 'WASM')]}
          brand="b"
          update={{ version: '0.6.0', onClick }}
        />,
      );
      const light = screen.getByRole('listitem', {
        name: 'Update 0.6.0 is available — view the release',
      });
      expect(light.className).toContain('tk-status-item-update');
      fireEvent.click(light);
      expect(onClick).toHaveBeenCalledTimes(1);
    });
  });
});
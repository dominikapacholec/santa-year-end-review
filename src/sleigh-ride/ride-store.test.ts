import { beforeEach, describe, expect, it } from 'vitest';

import { type EditorLayout, useRideStore } from './ride-store';

const editing: EditorLayout = { isReadOnly: false, isPaletteOpen: true, isPropertiesPanelOpen: true };
const riding: EditorLayout = { isReadOnly: true, isPaletteOpen: false, isPropertiesPanelOpen: false };

const ride = () => useRideStore.getState();

describe('ride store', () => {
  beforeEach(() => ride().stop());

  it('remembers the editor layout from before the ride', () => {
    ride().start('kick-off', editing);
    expect(ride().editorBefore).toEqual(editing);
  });

  it('keeps that layout when the ride restarts mid-way', () => {
    ride().start('kick-off', editing);
    ride().advance('kick-off->q1', 'q1');
    ride().start('kick-off', riding);

    expect(ride().nodePath).toEqual(['kick-off']);
    expect(ride().editorBefore).toEqual(editing);
  });

  it('forgets the layout when the ride ends', () => {
    ride().start('kick-off', editing);
    ride().stop();
    expect(ride()).toMatchObject({ active: false, nodePath: [], editorBefore: null });
  });

  it('shows the finale again after the sleigh moves on', () => {
    ride().start('kick-off', editing);
    ride().advance('kick-off->finale', 'finale');
    ride().dismissFinale();
    expect(ride().finaleDismissed).toBe(true);

    ride().back();
    expect(ride().finaleDismissed).toBe(false);

    ride().advance('kick-off->finale', 'finale');
    ride().dismissFinale();
    ride().start('kick-off', editing);
    expect(ride().finaleDismissed).toBe(false);
  });
});

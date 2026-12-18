import { describe, expect, it } from 'vitest';

import { santaDiagram } from '../diagram/santa-diagram';
import { parseSaved } from './persistence';

const { nodes, edges } = santaDiagram.diagram;
const save = (value: unknown) => JSON.stringify(value);

describe('parseSaved', () => {
  it('reads a diagram the app saved', () => {
    expect(parseSaved(save({ nodes, edges }))).toEqual({ nodes, edges });
  });

  it('ignores nothing saved, broken JSON and an empty diagram', () => {
    expect(parseSaved(null)).toBeNull();
    expect(parseSaved('{"nodes": [')).toBeNull();
    expect(parseSaved(save({ nodes: [], edges: [] }))).toBeNull();
  });

  it('ignores a copy without edges', () => {
    expect(parseSaved(save({ nodes }))).toBeNull();
  });

  it('ignores a copy with a node it cannot draw', () => {
    const [first, ...rest] = nodes;
    expect(parseSaved(save({ nodes: [{ ...first, position: null }, ...rest], edges }))).toBeNull();
    expect(parseSaved(save({ nodes: [{ ...first, data: {} }, ...rest], edges }))).toBeNull();
  });

  it('ignores a copy with an edge missing its ends', () => {
    const [first, ...rest] = edges;
    expect(parseSaved(save({ nodes, edges: [{ ...first, source: undefined }, ...rest] }))).toBeNull();
  });
});

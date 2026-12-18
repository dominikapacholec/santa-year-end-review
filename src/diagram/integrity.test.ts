import { describe, expect, it } from 'vitest';

import { NODE_KIND } from '../nodes/node-kinds';
import { link } from './builder';
import { checkIntegrity } from './integrity';
import { santaDiagram } from './santa-diagram';

const { nodes, edges } = santaDiagram.diagram;
const story = nodes.filter((node) => node.type !== NODE_KIND.section);
const count = (type: string) => story.filter((node) => node.type === type).length;

describe("Santa's Year-End Review diagram", () => {
  it('tells a complete story: every path starts at the kick-off and ends in Christmas Mode', () => {
    expect(checkIntegrity(nodes, edges)).toEqual([]);
  });

  it('has the expected cast', () => {
    expect(count(NODE_KIND.start)).toBe(1);
    expect(count(NODE_KIND.end)).toBe(1);
    expect(count(NODE_KIND.decision)).toBe(16);
    expect(count(NODE_KIND.task)).toBeGreaterThanOrEqual(6);
    expect(nodes.filter((node) => node.type === NODE_KIND.section)).toHaveLength(3);
  });

  it('uses unique node and edge ids', () => {
    expect(new Set(nodes.map((node) => node.id)).size).toBe(nodes.length);
    expect(new Set(edges.map((edge) => edge.id)).size).toBe(edges.length);
  });

  it('has branches converge: some nodes are reached from several directions', () => {
    const fanIn = new Map<string, number>();
    for (const edge of edges) fanIn.set(edge.target, (fanIn.get(edge.target) ?? 0) + 1);
    expect(fanIn.get('find-hat')).toBeGreaterThanOrEqual(10);
    expect(fanIn.get('investigate')).toBe(4);
  });

  it('keeps cards from overlapping', () => {
    const boxes = story.map((node) => ({ id: node.id, x: node.position.x, y: node.position.y }));
    for (const [i, a] of boxes.entries()) {
      for (const b of boxes.slice(i + 1)) {
        const apart = Math.abs(a.x - b.x) >= 220 || Math.abs(a.y - b.y) >= 50;
        expect(apart, `${a.id} overlaps ${b.id}`).toBe(true);
      }
    }
  });
});

describe('checkIntegrity', () => {
  it('reports a dead end', () => {
    const withoutExit = edges.filter((edge) => edge.source !== 'find-hat');
    const problems = checkIntegrity(nodes, withoutExit);
    expect(problems.some((p) => p.nodeId === 'find-hat' && p.message.includes('never reaches'))).toBe(true);
  });

  it('reports an unlabelled answer', () => {
    const unlabelled = edges.map((edge) =>
      edge.id === 'd1-plans->d1-plans-yes' ? link('d1-plans', 'd1-plans-yes') : edge,
    );
    expect(checkIntegrity(nodes, unlabelled).some((p) => p.message.includes('needs a label'))).toBe(true);
  });
});

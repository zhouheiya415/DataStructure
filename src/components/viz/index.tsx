import type { ComponentType } from 'react';
import type { VizKey } from '../../data/types';
import { ArrayViz } from './ArrayViz';
import { StackViz } from './StackViz';
import { QueueViz } from './QueueViz';
import { LinkedListViz } from './LinkedListViz';
import { HashTableViz } from './HashTableViz';
import { BinaryTreeViz } from './BinaryTreeViz';
import { HeapViz } from './HeapViz';
import { GraphViz } from './GraphViz';
import { TrieViz } from './TrieViz';
import { UnionFindViz } from './UnionFindViz';

const VISUALIZERS: Record<VizKey, ComponentType> = {
  array: ArrayViz,
  stack: StackViz,
  queue: QueueViz,
  'linked-list': LinkedListViz,
  'hash-table': HashTableViz,
  'binary-tree': BinaryTreeViz,
  heap: HeapViz,
  graph: GraphViz,
  trie: TrieViz,
  'union-find': UnionFindViz,
};

export function ChapterVisualizer({ viz }: { viz: VizKey }) {
  const Component = VISUALIZERS[viz];
  return <Component />;
}

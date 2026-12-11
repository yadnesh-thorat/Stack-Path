export type Language = 'python' | 'java' | 'sql';
export type Difficulty = 'Easy' | 'Medium' | 'Hard';

export type VizType =
  | 'array'
  | 'two-pointers'
  | 'sliding-window'
  | 'hash-map'
  | 'string'
  | 'stack'
  | 'queue'
  | 'grid'
  | 'tree'
  | 'graph';

export interface PointerMarker {
  index: number;
  label: string;
  tone?: 'coral' | 'teal' | 'amber';
}

export interface TreeNodeViz {
  id: string;
  val: string | number;
  x: number; // percentage 0..100
  y: number; // px
  parentId?: string;
  state?: 'default' | 'active' | 'visited';
}

export interface GraphNodeViz {
  id: string;
  x: number; // percentage 0..100
  y: number; // px
  state?: 'default' | 'active' | 'visited';
}

export interface GraphEdgeViz {
  from: string;
  to: string;
}

export interface TraceStep {
  line: number; // 1-indexed line in Python code
  narrative: string;
  array?: (string | number)[];
  arrayLabel?: string;
  secondaryArray?: (string | number)[];
  secondaryLabel?: string;
  pointers?: PointerMarker[];
  windowRange?: [number, number]; // [l, r] inclusive
  highlights?: {
    indices: number[];
    tone: 'a' | 'b' | 'ok' | 'window' | 'muted';
  }[];
  stack?: string[];
  queue?: string[];
  hashMap?: Record<string, string | number>;
  grid?: number[][];
  treeNodes?: TreeNodeViz[];
  graphNodes?: GraphNodeViz[];
  graphEdges?: GraphEdgeViz[];
  vars: Record<string, string | number>;
  output?: string;
}

export interface HowToThink {
  pattern: string;
  intuition: string;
  complexity: string;
}

export interface Lesson {
  id: string;
  day: number;
  dayTitle: string;
  week: number;
  weekTitle: string;
  title: string;
  difficulty: Difficulty;
  concept: string;
  hint: string;
  howToThink: HowToThink;
  vizType: VizType;
  code: string;
  javaCode?: string;
  sampleInput: string;
  steps: TraceStep[];
}

export interface TheoryQA {
  id: number;
  question: string;
  answer: string;
}

export interface PracticalSolution {
  id: number;
  title: string;
  summary: string;
}

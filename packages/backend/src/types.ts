export interface NodeData {
  label: string;
  [key: string]: any; // For node-specific data like prompt, command, etc.
}

export interface Node {
  id: string;
  type: string; // e.g., 'inputNode', 'llmNode', 'outputNode'
  position: { x: number; y: number };
  data: NodeData;
}

export interface Edge {
  id: string;
  source: string;
  target: string;
  sourceHandle?: string | null;
  targetHandle?: string | null;
}

export interface Flow {
  nodes: Node[];
  edges: Edge[];
}

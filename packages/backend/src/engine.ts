import { Flow, Node } from './types';
import { executeInputNode } from './nodes/inputNode';
import { executeOutputNode } from './nodes/outputNode';
import { executeLlmNode } from './nodes/llmNode';
import { executeConditionalNode } from './nodes/conditionalNode';
import { executeCommandNode } from './nodes/commandNode';

// A registry mapping node types to their execution functions
const nodeExecutors: Record<string, (node: Node, input: any) => Promise<any>> = {
  'inputNode': executeInputNode,
  'outputNode': executeOutputNode,
  'llmNode': executeLlmNode,
  'conditionalNode': executeConditionalNode,
  'commandNode': executeCommandNode,
};

export class FlowEngine {
  private flow: Flow;

  constructor(flow: Flow) {
    this.flow = flow;
  }

  public async execute(initialInput: Record<string, any>): Promise<Record<string, any>> {
    console.log('--- Starting Flow Execution ---');

    // TODO: Implement a real topological sort to get nodes in the correct order.
    const executionOrder: Node[] = this.getExecutionOrder();
    const nodeOutputs: Record<string, any> = { ...initialInput };

    for (const node of executionOrder) {
      const executor = nodeExecutors[node.type];
      if (!executor) {
        console.warn(`No executor found for node type: ${node.type}`);
        continue;
      }

      // TODO: Gather inputs from parent nodes based on edges.
      const input = nodeOutputs[node.id] || null; // Placeholder for actual input gathering

      const output = await executor(node, input);
      nodeOutputs[node.id] = output;

      // TODO: Pass output to connected nodes.
    }

    console.log('--- Flow Execution Finished ---');
    // TODO: Collect results from 'outputNode' instances
    return { finalResult: 'Flow executed (placeholder)' };
  }

  private getExecutionOrder(): Node[] {
    // Placeholder: returning nodes in the order they are defined.
    // A real implementation requires a topological sort.
    console.log('Warning: Using naive execution order. Implement topological sort.');
    return this.flow.nodes;
  }

  private getNode(nodeId: string): Node | undefined {
    return this.flow.nodes.find(node => node.id === nodeId);
  }
}

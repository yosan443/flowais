import { Node } from '../types';

export async function executeOutputNode(node: Node, input: any): Promise<any> {
  console.log(`Executing Output Node ${node.id} with input:`, input);
  // The output node simply returns the input it received.
  // The engine will collect this as a final result of the flow.
  return input;
}

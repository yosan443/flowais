import { Node } from '../types';

interface InputNodeData {
  value: any;
}

export async function executeInputNode(node: Node, input: InputNodeData): Promise<any> {
  console.log(`Executing Input Node ${node.id}`);
  // The input node simply takes its configured data (`value`) and passes it on.
  return node.data.value || input.value;
}

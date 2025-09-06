import { Node } from '../types';

interface ConditionalNodeData {
  systemPrompt: string; // e.g., "Does the following text contain a question? Answer only YES or NO."
  model: string;
}

// The output specifies which branch to take and what data to pass to it.
export interface ConditionalOutput {
  branch: string; // e.g., 'YES', 'NO'
  data: any;
}

export async function executeConditionalNode(node: Node, input: any): Promise<ConditionalOutput> {
  console.log(`Executing Conditional Node ${node.id}`);

  const { systemPrompt, model } = node.data as ConditionalNodeData;

  // TODO: Implement actual LLM call, similar to LlmNode
  // The system prompt will be crucial for constraining the output.

  // Simulate a random choice for the branch
  const branches = ['YES', 'NO'];
  const chosenBranch = branches[Math.floor(Math.random() * branches.length)];

  console.log(`  - Condition resolved to: ${chosenBranch}`);

  // The output object includes the branch name, which the engine will use
  // to pick the correct outgoing edge. The original input is passed along.
  return {
    branch: chosenBranch,
    data: input,
  };
}

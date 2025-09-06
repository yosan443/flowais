import { Node } from '../types';

interface LlmNodeData {
  systemPrompt: string;
  model: string;
}

export async function executeLlmNode(node: Node, input: string): Promise<string> {
  console.log(`Executing LLM Node ${node.id}`);

  const { systemPrompt, model } = node.data as LlmNodeData;

  console.log(`  - Model: ${model}`);
  console.log(`  - System Prompt: ${systemPrompt}`);
  console.log(`  - Input: ${input}`);

  // TODO: Replace with actual LLM API call
  // This will involve a service that handles different providers (OpenAI, Anthropic, etc.)
  // and manages API keys securely.

  // Simulate an API call with a delay
  await new Promise(resolve => setTimeout(resolve, 1000));

  const output = `Mock response for input "${input}" using model ${model}.`;

  console.log(`  - Output: ${output}`);
  return output;
}

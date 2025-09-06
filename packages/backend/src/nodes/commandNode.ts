import { Node } from '../types';

interface CommandNodeData {
  command: string; // e.g., "python script.py"
}

export async function executeCommandNode(node: Node, input: any): Promise<string> {
  console.log(`Executing Command Node ${node.id}`);

  const { command } = node.data as CommandNodeData;

  console.log(`  - Command: ${command}`);
  console.log(`  - Input (stdin): ${JSON.stringify(input)}`);

  // --- SECURITY WARNING ---
  // The actual implementation of this node MUST run inside a secure,
  // isolated sandbox (e.g., a Docker container) to prevent
  // arbitrary code execution on the host machine.
  // The current implementation is a placeholder for development purposes only.

  // Simulate command execution
  await new Promise(resolve => setTimeout(resolve, 500));

  const output = `Mock output for command "${command}" with input "${JSON.stringify(input)}"`;

  console.log(`  - Output (stdout): ${output}`);
  return output;
}

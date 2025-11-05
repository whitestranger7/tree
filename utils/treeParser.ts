import type { TreeNode } from "../types";

export const parseTree = (input: string): TreeNode => {
  if (!input.trim()) {
    throw new Error('Input is empty');
  }

  const childrenMap = new Map<string, Set<string>>();
  const allNodes = new Set<string>();
  const childNodes = new Set<string>();

  const statements = input.split(';').map(s => s.trim()).filter(s => s);

  for (const statement of statements) {
    const parts = statement.split('>').map(p => p.trim()).filter(p => p);
    
    if (parts.length === 0) continue;

    allNodes.add(parts[0]);

    for (let i = 0; i < parts.length - 1; i++) {
      const parent = parts[i];
      const childrenStr = parts[i + 1];

      const children = childrenStr.split(',').map(c => c.trim()).filter(c => c);

      for (const child of children) {
        if (parent === child) {
          throw new Error(`parent cannot be parent of itself`);
        }

        allNodes.add(parent);
        allNodes.add(child);
        childNodes.add(child);

        if (!childrenMap.has(parent)) {
          childrenMap.set(parent, new Set());
        }
        childrenMap.get(parent)!.add(child);
      }
    }
  }

  const roots = Array.from(allNodes).filter(node => !childNodes.has(node));

  if (roots.length === 0) {
    throw new Error('circular dependency');
  }

  const root = roots[0];

  const buildNode = (nodeName: string, visited: Set<string>): TreeNode => {
    if (visited.has(nodeName)) {
      throw new Error(`cycle with node ${nodeName}`);
    }

    const newVisited = new Set(visited);
    newVisited.add(nodeName);

    const children = childrenMap.get(nodeName);
    const childNodes: TreeNode[] = [];

    if (children) {
      for (const child of children) {
        childNodes.push(buildNode(child, newVisited));
      }
    }

    return {
      name: nodeName,
      children: childNodes,
    };
  };

  return buildNode(root, new Set());
};
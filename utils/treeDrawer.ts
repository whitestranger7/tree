import type { TreeNode } from "../types";

export const renderTree = (node: TreeNode): string[] => {
  const lines: string[] = [];
  
  if (node.children.length === 0) {
    lines.push(node.name);
    return lines;
  }
  
  if (node.children.length === 1) {
    const childLines = renderTree(node.children[0]);
    const childWidth = Math.max(...childLines.map(l => l.length));
    const nodePadding = Math.floor((childWidth - node.name.length) / 2);
    
    lines.push(' '.repeat(Math.max(0, nodePadding)) + node.name);
    lines.push(' '.repeat(Math.max(0, nodePadding)) + ' '.repeat(Math.floor(node.name.length / 2)) + '|');
    lines.push(...childLines);
    
    return lines;
  }
  
  const childTrees = node.children.map(child => renderTree(child));
  const childWidths = childTrees.map(tree => Math.max(...tree.map(l => l.length)));
  const childHeights = childTrees.map(tree => tree.length);
  const maxHeight = Math.max(...childHeights);
  
  let totalWidth = 0;
  const positions: number[] = [];
  
  for (let i = 0; i < childWidths.length; i++) {
    positions.push(totalWidth);
    totalWidth += childWidths[i];
    if (i < childWidths.length - 1) {
      totalWidth += 1;
    }
  }
  
  const firstChildCenter = positions[0] + Math.floor(childWidths[0] / 2);
  const lastChildCenter = positions[positions.length - 1] + Math.floor(childWidths[childWidths.length - 1] / 2);
  const parentCenter = Math.floor((firstChildCenter + lastChildCenter) / 2);
  const parentPos = Math.max(0, parentCenter - Math.floor(node.name.length / 2));
  
  lines.push(' '.repeat(parentPos) + node.name);
  
  let connectorLine = ' '.repeat(totalWidth);
  const connectorArr = connectorLine.split('');
  
  for (let i = 0; i < childWidths.length; i++) {
    const childCenter = positions[i] + Math.floor(childWidths[i] / 2);
    
    if (i === 0) {
      if (childWidths.length === 2) {
        connectorArr[childCenter] = '/';
      } else {
        connectorArr[childCenter] = '/';
      }
    } else if (i === childWidths.length - 1) {
      connectorArr[childCenter] = '\\';
    } else {
      connectorArr[childCenter] = '|';
    }
  }
  
  lines.push(connectorArr.join(''));

  console.log(lines);
  
  for (let lineIdx = 0; lineIdx < maxHeight; lineIdx++) {
    let line = ' '.repeat(totalWidth);
    const lineArr = line.split('');
    
    for (let childIdx = 0; childIdx < childTrees.length; childIdx++) {
      const childTree = childTrees[childIdx];
      if (lineIdx < childTree.length) {
        const childLine = childTree[lineIdx];
        const pos = positions[childIdx];
        
        for (let charIdx = 0; charIdx < childLine.length; charIdx++) {
          lineArr[pos + charIdx] = childLine[charIdx];
        }
      }
    }
    
    lines.push(lineArr.join(''));
  }
  
  return lines;
};
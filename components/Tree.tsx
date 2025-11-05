import type { TreeNode } from "../types";

import { View, Text, StyleSheet } from "react-native";
import { renderTree } from "../utils/treeDrawer";

interface TreeProps {
  node: TreeNode;
}

export const Tree = ({ node }: TreeProps) => {
  const lines = renderTree(node);
  return (
    <View style={styles.treeDisplay}>
      {lines.map((line, index) => (
        <Text key={index} style={styles.treeLine}>
          {line}
        </Text>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  treeDisplay: {
    padding: 20,
    backgroundColor: "#f5f5f5",
    borderRadius: 8,
    alignSelf: "center",
  },
  treeLine: {
    fontSize: 16,
    lineHeight: 24,
    color: "#333",
  },
});
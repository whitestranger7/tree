import { useState } from "react";
import {
  Button,
  StyleSheet,
  Text,
  TextInput,
  View,
  ScrollView,
} from "react-native";
import { parseTree } from "./utils/treeParser";
import { Tree } from "./components/Tree";

interface TreeNode {
  name: string;
  children: TreeNode[];
}

export default function App() {
  const [input, setInput] = useState("");
  const [tree, setTree] = useState<TreeNode | null>(null);
  const [error, setError] = useState<null | string>(null);

  const buildTree = () => {
    try {
      const result = parseTree(input);
      setTree(result);
      setError(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
      setTree(null);
    }
  };

  console.log(tree);

  const renderTree = () => {
    if (error) return <Text style={styles.error}>{error}</Text>;
    if (!tree) return null;
    return (
      <ScrollView style={styles.treeContainer}>
        <Tree node={tree} />
      </ScrollView>
    );
  };

  return (
    <View style={styles.container}>
      <TextInput style={styles.input} value={input} onChangeText={setInput} />
      <Button title="Build Tree" onPress={buildTree} />
      {renderTree()}
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    width: "80%",
    height: 50,
    borderColor: "gray",
    borderWidth: 1,
    borderRadius: 8,
    marginBottom: 10,
    padding: 10,
  },
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  error: {
    color: "red",
    marginTop: 20,
    fontSize: 16,
    textAlign: "center",
  },
  treeContainer: {
    marginTop: 20,
    width: "100%",
    maxHeight: 400,
  },
});

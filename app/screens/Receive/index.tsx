import { Feather } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

export default function Receive() {
  return (
    <View style={styles.container}>
      <Feather name="download" size={64} color="#00b894" />
      <Text style={styles.text}>Receive Money</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },
  text: { fontSize: 28, fontWeight: "bold", marginTop: 16, color: "#00b894" },
});

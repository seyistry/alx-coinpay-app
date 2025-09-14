import { Feather } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

export default function Send() {
  return (
    <View style={styles.container}>
      <Feather name="send" size={64} color="#fdcb6e" />
      <Text style={styles.text}>Send Money</Text>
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
  text: { fontSize: 28, fontWeight: "bold", marginTop: 16, color: "#fdcb6e" },
});

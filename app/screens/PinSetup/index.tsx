import { MaterialIcons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

export default function PinSetup() {
  return (
    <View style={styles.container}>
      <MaterialIcons name="pin" size={64} color="#c0392b" />
      <Text style={styles.text}>Set Up PIN</Text>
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
  text: { fontSize: 28, fontWeight: "bold", marginTop: 16, color: "#c0392b" },
});

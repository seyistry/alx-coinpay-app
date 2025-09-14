import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

export default function AccountSetup() {
  return (
    <View style={styles.container}>
      <Ionicons name="settings" size={64} color="#8e44ad" />
      <Text style={styles.text}>Account Setup</Text>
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
  text: { fontSize: 28, fontWeight: "bold", marginTop: 16, color: "#8e44ad" },
});

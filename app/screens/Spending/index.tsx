import { MaterialIcons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

export default function Spending() {
  return (
    <View style={styles.container}>
      <MaterialIcons name="bar-chart" size={64} color="#6c5ce7" />
      <Text style={styles.text}>Spending</Text>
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
  text: { fontSize: 28, fontWeight: "bold", marginTop: 16, color: "#6c5ce7" },
});

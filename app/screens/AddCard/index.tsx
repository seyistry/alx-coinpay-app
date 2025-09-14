import { MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

export default function AddCard() {
  return (
    <View style={styles.container}>
      <MaterialCommunityIcons
        name="credit-card-plus-outline"
        size={64}
        color="#00b894"
      />
      <Text style={styles.text}>Add Card</Text>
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

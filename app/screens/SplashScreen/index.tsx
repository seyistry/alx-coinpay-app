import { MaterialIcons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

export default function SplashScreen() {
  return (
    <View style={styles.container}>
      <MaterialIcons name="payments" size={64} color="#2e86de" />
      <Text style={styles.text}>CoinPay</Text>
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
  text: { fontSize: 32, fontWeight: "bold", marginTop: 16, color: "#2e86de" },
});

import { MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

export default function AccountVerification() {
  return (
    <View style={styles.container}>
      <MaterialCommunityIcons name="account-check" size={64} color="#16a085" />
      <Text style={styles.text}>Verify Account</Text>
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
  text: { fontSize: 28, fontWeight: "bold", marginTop: 16, color: "#16a085" },
});

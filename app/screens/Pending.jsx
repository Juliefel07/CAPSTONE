import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../context/ThemeContext";
import { themes } from "../theme/colors";
import { useRouter } from "expo-router";

export default function Pending() {
  const router = useRouter();
  const { theme } = useTheme();
  const colors = themes[theme];

  const [pendingItems, setPendingItems] = useState([
    { id: "1", document: "Transcript Request" },
    { id: "2", document: "Enrollment Form" },
  ]);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Back Button */}
      <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
        <Ionicons name="arrow-back" size={26} color={colors.text} />
      </TouchableOpacity>

      <Text style={[styles.title, { color: colors.text }]}>Pending Requests</Text>

      <FlatList
        data={pendingItems}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={[styles.card, { backgroundColor: colors.card }]}>
            <Text style={[styles.cardTitle, { color: colors.text }]}>{item.document}</Text>
          </View>
        )}
        ListEmptyComponent={
          <Text style={{ color: colors.subText, textAlign: "center", marginTop: 50 }}>
            No pending items.
          </Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 20, paddingTop: 40 },
  backBtn: { marginBottom: 10 },
  title: { fontSize: 28, fontWeight: "bold", marginBottom: 20 },
  card: {
    padding: 15,
    borderRadius: 10,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#ccc",
  },
  cardTitle: { fontSize: 16, fontWeight: "bold" },
});

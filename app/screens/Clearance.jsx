import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../context/ThemeContext";
import { themes } from "../theme/colors";
import { useRouter } from "expo-router";

export default function Clearance() {
  const router = useRouter();
  const { theme } = useTheme();
  const colors = themes[theme];

  const [clearances, setClearances] = useState([
    { id: "1", name: "Library", status: "Pending" },
    { id: "2", name: "Finance", status: "Completed" },
    { id: "3", name: "Registrar", status: "Pending" },
  ]);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Back Button */}
      <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
        <Ionicons name="arrow-back" size={26} color={colors.text} />
      </TouchableOpacity>

      <Text style={[styles.title, { color: colors.text }]}>Clearances</Text>

      <FlatList
        data={clearances}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={[styles.card, { backgroundColor: colors.card }]}>
            <Text style={[styles.cardTitle, { color: colors.text }]}>{item.name}</Text>
            <Text
              style={{
                color:
                  item.status === "Completed"
                    ? "#4caf50"
                    : "#FF7043",
                fontWeight: "bold",
              }}
            >
              {item.status}
            </Text>
          </View>
        )}
        ListEmptyComponent={
          <Text style={{ color: colors.subText, textAlign: "center", marginTop: 50 }}>
            No clearances found.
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
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 15,
    borderRadius: 10,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#ccc",
  },
  cardTitle: { fontSize: 16, fontWeight: "bold" },
});

import React, { useState } from "react";
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useTheme } from "../context/ThemeContext";
import { themes } from "../theme/colors";

export default function Enrollment() {
  const router = useRouter(); // ✅ Expo Router
  const { theme } = useTheme();
  const colors = themes[theme];

  const [enrollments, setEnrollments] = useState([
    { id: "1", course: "Math 101", status: "Enrolled" },
    { id: "2", course: "Physics 201", status: "Pending" },
    { id: "3", course: "History 105", status: "Completed" },
  ]);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Back button */}
      <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
        <Ionicons name="arrow-back" size={26} color={colors.text} />
        <Text style={[styles.backText, { color: colors.text }]}>Back</Text>
      </TouchableOpacity>

      <Text style={[styles.title, { color: colors.text }]}>Enrollment</Text>

      <FlatList
        data={enrollments}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={[styles.card, { backgroundColor: colors.card }]}>
            <Text style={[styles.cardTitle, { color: colors.text }]}>{item.course}</Text>
            <Text
              style={{
                color:
                  item.status === "Completed"
                    ? "#4caf50"
                    : item.status === "Pending"
                    ? "#FF7043"
                    : "#2196F3",
                fontWeight: "bold",
              }}
            >
              {item.status}
            </Text>
          </View>
        )}
        ListEmptyComponent={
          <Text style={{ color: colors.subText, textAlign: "center", marginTop: 50 }}>
            No enrollment data.
          </Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 20, paddingTop: 40 },
  backBtn: { flexDirection: "row", alignItems: "center", marginBottom: 20 },
  backText: { marginLeft: 5, fontSize: 16 },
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

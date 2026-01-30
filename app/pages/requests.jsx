// app/screens/Requests.jsx
import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { auth } from "../../firebase/config";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../context/ThemeContext";
import { themes } from "../theme/colors";

export default function Requests() {
  const router = useRouter();
  const user = auth.currentUser;
  const [requests, setRequests] = useState([]);
  const { theme } = useTheme();
  const colors = themes[theme];

  useEffect(() => {
    const loadRequests = async () => {
      if (!user) return;
      const key = `requests_${user.uid}`;
      try {
        const stored = await AsyncStorage.getItem(key);
        if (stored) {
          setRequests(JSON.parse(stored));
        }
      } catch (err) {
        console.error("Failed to load requests", err);
      }
    };
    loadRequests();
  }, [user]);

  const renderRequest = ({ item }) => {
    let statusColor;
    if (item.status === "Completed") statusColor = colors.success;
    else if (item.status === "To Receive") statusColor = colors.warning;
    else statusColor = colors.processing;

    return (
      <View style={[styles.requestCard, { backgroundColor: colors.card }]}>
        <Text style={[styles.docTitle, { color: colors.text }]}>{item.document}</Text>
        <Text style={[styles.docInfo, { color: colors.subText }]}>
          {item.firstName} {item.lastName} • {item.studentId}
        </Text>
        <Text style={[styles.docInfo, { color: colors.subText }]}>Date: {item.date}</Text>
        <Text style={[styles.docInfo, { color: colors.subText }]}>Reason: {item.reason}</Text>
        <Text style={[styles.status, { color: colors.subText }]}>
          Status: <Text style={{ color: statusColor }}>{item.status}</Text>
        </Text>
      </View>
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Back Arrow */}
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => router.back()}
      >
        <Ionicons name="arrow-back" size={28} color={colors.text} />
        <Text style={[styles.backText, { color: colors.text }]}>Back</Text>
      </TouchableOpacity>

      <Text style={[styles.title, { color: colors.text }]}>My Requests</Text>

      {requests.length === 0 ? (
        <Text style={[styles.text, { color: colors.subText }]}>
          You have no requests yet.
        </Text>
      ) : (
        <FlatList
          data={requests}
          keyExtractor={(item) => item.id}
          renderItem={renderRequest}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  backButton: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
    marginTop: 20,
  },
  backText: {
    fontSize: 18,
    marginLeft: 6,
  },
  title: { fontSize: 24, fontWeight: "700", marginBottom: 15 },
  text: { fontSize: 16, textAlign: "center", marginTop: 20 },
  requestCard: {
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  docTitle: { fontSize: 16, fontWeight: "bold" },
  docInfo: { fontSize: 14, marginTop: 3 },
  status: { marginTop: 5, fontSize: 14 },
});

// app/screens/Notifications.jsx
import React from "react";
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from "react-native";
import { useNotifications } from "../context/NotificationsContext";
import { useRouter } from "expo-router";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useTheme } from "../context/ThemeContext";
import { themes } from "../theme/colors";

export default function Notifications() {
  const { notifications } = useNotifications();
  const router = useRouter();
  const { theme } = useTheme();
  const colors = themes[theme];

  // Map request status to messages
  const getMessage = (notification) => {
    switch (notification.status) {
      case "Processed":
        return "Your request has been processed";
      case "To Receive":
        return "Your request is ready to receive";
      case "Ready to Claim":
        return "Your documents are ready to claim";
      default:
        return notification.message || "You have a new notification";
    }
  };

  // Default notifications when user has none
  const defaultNotifications = [
    { id: "default1", message: "Welcome! You have no new notifications.", status: "default" },
    { id: "default2", message: "Your profile is up to date.", status: "default" },
    { id: "default3", message: "Check out the latest updates in your dashboard.", status: "default" },
    { id: "default4", message: "Submit a new document request anytime.", status: "default" },
    { id: "default5", message: "Stay tuned for updates on your requests.", status: "default" },
  ];

  const dataToShow = notifications.length === 0 ? defaultNotifications : notifications;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Back arrow */}
      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
        <Ionicons name="arrow-back" size={28} color={colors.text} />
      </TouchableOpacity>

      <Text style={[styles.title, { color: colors.text }]}>Notifications</Text>

      <FlatList
        data={dataToShow}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={[styles.notifCard, { backgroundColor: colors.card }]}>
            <Text
              style={[
                styles.text,
                { color: item.status === "default" ? colors.subText : colors.text },
              ]}
            >
              {item.status === "default" ? item.message : getMessage(item)}
            </Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  backButton: {
    marginBottom: 15,
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 20,
  },
  title: { fontSize: 24, fontWeight: "700", marginBottom: 15 },
  text: { fontSize: 16 },
  notifCard: {
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
});

// app/screens/AccountSettings.jsx
import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Switch,
  Alert,
} from "react-native";
import { auth } from "../../firebase/config";
import { signOut, deleteUser } from "firebase/auth";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../context/ThemeContext";
import { themes } from "../theme/colors";

export default function AccountSettings() {
  const router = useRouter();
  const user = auth.currentUser;
  const { theme } = useTheme();
  const colors = themes[theme];

  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      router.replace("/login");
    } catch (error) {
      Alert.alert("Error", error.message);
    }
  };

  const handleDeleteAccount = () => {
    Alert.alert(
      "Delete Account",
      "This action is permanent. Are you sure?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            try {
              await deleteUser(user);
              router.replace("/login");
            } catch (error) {
              Alert.alert(
                "Error",
                "Re-authentication required to delete account."
              );
            }
          },
        },
      ]
    );
  };

  const Row = ({ label, value, onPress, danger }) => (
    <TouchableOpacity
      style={[styles.row, { borderBottomColor: colors.subText }]}
      onPress={onPress}
      disabled={!onPress}
    >
      <Text
        style={[
          styles.rowLabel,
          { color: danger ? colors.warning : colors.text },
        ]}
      >
        {label}
      </Text>
      {value && (
        <Text style={[styles.rowValue, { color: colors.subText }]}>{value}</Text>
      )}
    </TouchableOpacity>
  );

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

      <Text style={[styles.header, { color: colors.text }]}>Account Settings</Text>

      {/* ACCOUNT */}
      <Text style={[styles.section, { color: colors.subText }]}>Account</Text>

      <Row label="Edit Profile" value=">" onPress={() => router.push("/edit")} />
      <Row label="Email" value={user?.email} />
      <Row label="Change Password" value=">" onPress={() => router.push("/change-password")} />

      {/* PREFERENCES */}
      <Text style={[styles.section, { color: colors.subText }]}>Preferences</Text>

      <View style={[styles.row, { borderBottomColor: colors.subText }]}>
        <Text style={[styles.rowLabel, { color: colors.text }]}>Notifications</Text>
        <Switch
          value={notificationsEnabled}
          onValueChange={setNotificationsEnabled}
        />
      </View>

      {/* SECURITY */}
      <Text style={[styles.section, { color: colors.subText }]}>Security</Text>

      <Row label="Logout" onPress={handleLogout} />
      <Row label="Delete Account" danger onPress={handleDeleteAccount} />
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
  header: {
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 25,
  },
  section: {
    fontSize: 14,
    marginTop: 25,
    marginBottom: 10,
    textTransform: "uppercase",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 15,
    borderBottomWidth: 1,
  },
  rowLabel: {
    fontSize: 16,
  },
  rowValue: {
    fontSize: 16,
  },
});

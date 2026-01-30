import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
  Switch,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "../../firebase/config";
import { useTheme } from "../context/ThemeContext";

// Define theme colors
export const themes = {
  dark: {
    background: "#0B132B",
    text: "#fff",
    card: "#1E1E1E",
    icon: "#fff",
  },
  light: {
    background: "#fff",
    text: "#000",
    card: "#f2f2f2",
    icon: "#000",
  },
};

export default function Profile() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const { theme, toggleTheme } = useTheme();
  const colors = themes[theme];

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      if (!u) router.replace("/auth/SignIn");
      setUser(u);
    });
    return unsub;
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
    router.replace("/auth/SignIn");
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>
          Profile
        </Text>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 30 }}>
        {/* Avatar */}
        <View style={styles.avatarSection}>
          <View style={styles.avatarCircle}>
            <Ionicons name="person" size={70} color="#1e1e1e" />
          </View>
          <Text style={[styles.name, { color: colors.text }]}>
            {user?.displayName || "Student Name"}
          </Text>
          <Text style={[styles.email, { color: colors.text }]}>
            {user?.email}
          </Text>
        </View>

        {/* Menu */}
        <View style={styles.menu}>
          <MenuItem
            icon="person-outline"
            text="Edit Profile"
            onPress={() => router.push("/pages/edit")}
            colors={colors}
          />
          <MenuItem
            icon="document-text-outline"
            text="My Request"
            onPress={() => router.push("/pages/requests")}
            colors={colors}
          />
          <MenuItem
            icon="school-outline"
            text="Academic Information"
            onPress={() => router.push("/pages/academic")}
            colors={colors}
          />
          <MenuItem
            icon="settings-outline"
            text="Account Settings"
            onPress={() => router.push("/pages/settings")}
            colors={colors}
          />
          <MenuItem
            icon="notifications-outline"
            text="Notifications"
            onPress={() => router.push("/pages/notifications")}
            colors={colors}
          />
          <MenuItem
            icon="help-circle-outline"
            text="Support & Help"
            onPress={() => router.push("/pages/support")}
            colors={colors}
          />

          {/* Dark Mode Toggle */}
          <View style={[styles.menuItem, { backgroundColor: colors.card }]}>
            <View style={styles.menuLeft}>
              <Ionicons
                name={theme === "dark" ? "moon-outline" : "sunny-outline"}
                size={20}
                color={colors.icon}
              />
              <Text style={[styles.menuText, { color: colors.text }]}>
                Dark Mode
              </Text>
            </View>
            <Switch value={theme === "dark"} onValueChange={toggleTheme} />
          </View>
        </View>

        {/* Logout */}
        <TouchableOpacity
          style={[styles.logoutBtn, { backgroundColor: "#5A4DFF" }]}
          onPress={handleLogout}
        >
          <Text style={styles.logoutText}>Log out</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

/* Reusable menu row */
const MenuItem = ({ icon, text, onPress, colors }) => (
  <TouchableOpacity
    style={[styles.menuItem, { backgroundColor: colors.card }]}
    onPress={onPress}
  >
    <View style={styles.menuLeft}>
      <Ionicons name={icon} size={20} color={colors.icon} />
      <Text style={[styles.menuText, { color: colors.text }]}>{text}</Text>
    </View>
    <Ionicons name="chevron-forward" size={20} color={colors.icon} />
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  /* Header */
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingTop: 50,
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "700",
    marginLeft: 15,
  },

  /* Avatar */
  avatarSection: {
    alignItems: "center",
    marginBottom: 30,
  },
  avatarCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 15,
  },
  name: {
    fontSize: 22,
    fontWeight: "700",
  },
  email: {
    fontSize: 14,
  },

  /* Menu */
  menu: {
    paddingHorizontal: 20,
  },
  menuItem: {
    borderRadius: 10,
    paddingVertical: 14,
    paddingHorizontal: 15,
    marginBottom: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  menuLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  menuText: {
    marginLeft: 10,
    fontSize: 15,
    fontWeight: "600",
  },

  /* Logout */
  logoutBtn: {
    marginHorizontal: 40,
    marginTop: 10,
    paddingVertical: 14,
    borderRadius: 30,
    alignItems: "center",
    marginBottom: 0,
  },
  logoutText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },
});

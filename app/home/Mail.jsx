import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  Image,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useTheme } from "../context/ThemeContext";
import { themes } from "../theme/colors";

const OFFICE_START = 8;
const OFFICE_END = 17;

export default function Mail() {
  const [selectedChat, setSelectedChat] = useState(null);
  const [announcementMessages, setAnnouncementMessages] = useState([]);
  const [search, setSearch] = useState("");
  const [conversations, setConversations] = useState([]);
  const router = useRouter();

  const { theme } = useTheme();
  const colors = themes[theme];

  useEffect(() => {
    checkRegistrarStatus();
  }, []);

  const checkRegistrarStatus = () => {
    const now = new Date();
    const currentHour = now.getHours();
    const day = now.getDay();
    const isWeekday = day >= 1 && day <= 5;
    const isOpen =
      isWeekday && currentHour >= OFFICE_START && currentHour < OFFICE_END;

    if (isOpen) {
      const adminAnnouncement = {
        id: "admin",
        name: "Registrar Announcement",
        message: "The school registrar is OPEN",
        time: `${now.getHours()}:${String(now.getMinutes()).padStart(2, "0")}`,
        avatar: "https://cdn-icons-png.flaticon.com/512/906/906343.png",
        isAdmin: true,
      };

      setAnnouncementMessages([
        {
          id: "a1",
          text: "📢 The school registrar is now OPEN. Office hours: 8:00 AM – 5:00 PM.",
          sender: "admin",
        },
      ]);

      setConversations([adminAnnouncement]);
    } else {
      setAnnouncementMessages([]);
      setConversations([]);
    }
  };

  const filteredConversations = conversations.filter(
    (item) =>
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.message.toLowerCase().includes(search.toLowerCase())
  );

  // --- Chat screen ---
  if (selectedChat) {
    return (
      <View style={[styles.chatContainer, { backgroundColor: colors.background }]}>
        <View style={[styles.chatHeader, { backgroundColor: colors.card }]}>
          <TouchableOpacity onPress={() => setSelectedChat(null)}>
            <Ionicons name="arrow-back" size={24} color={colors.text} />
          </TouchableOpacity>
          <Image source={{ uri: selectedChat.avatar }} style={styles.chatAvatar} />
          <Text style={[styles.chatName, { color: colors.text }]}>{selectedChat.name}</Text>
         
        </View>

        <FlatList
          data={announcementMessages}
          keyExtractor={(item) => item.id}
          style={styles.messagesList}
          renderItem={({ item }) => (
            <View style={[styles.messageBubble, styles.theirBubble, { backgroundColor: colors.card }]}>
              <Text style={[styles.messageText, { color: colors.text }]}>{item.text}</Text>
            </View>
          )}
        />
      </View>
    );
  }

  // --- Main Mail page ---
  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
        <Text style={[styles.title, { color: colors.text }]}>Messages</Text>
        
      </View>

      {/* 🔍 Search Bar */}
      <View style={[styles.searchContainer, { backgroundColor: colors.card }]}>
        <Ionicons name="search" size={20} color={colors.icon} style={styles.searchIcon} />
        <TextInput
          style={[styles.searchInput, { color: colors.text }]}
          placeholder="Search messages..."
          placeholderTextColor={theme === "dark" ? "#aaa" : "#666"}
          value={search}
          onChangeText={setSearch}
        />
      </View>

      {/* 📚 Floating Tutorial Icon Button */}
      <TouchableOpacity
        style={styles.floatingButton}
        onPress={() => router.push("/home/Tutorial")}
      >
        <Ionicons name="book-outline" size={26} color="#fff" />
      </TouchableOpacity>

      <FlatList
  data={filteredConversations}
  keyExtractor={(item) => item.id}
  renderItem={({ item }) => (
    <TouchableOpacity
      style={[
        styles.chatItem,
        {
          backgroundColor: item.isAdmin
            ? colors.admin || (theme === "dark" ? "#413b3b" : "#ddd") // fallback if admin color missing
            : colors.card,
        },
      ]}
      onPress={() => setSelectedChat(item)}
    >
      <Image source={{ uri: item.avatar }} style={styles.avatar} />
      <View style={styles.chatInfo}>
        <Text
          style={[
            styles.chatName,
            item.isAdmin
              ? { color: colors.adminText || "#3497cc", fontWeight: "bold" } // admin text color
              : { color: colors.text },
          ]}
        >
          {item.name}
        </Text>
        <Text
          style={[
            styles.chatMessage,
            item.isAdmin
              ? { color: colors.adminText || "#968585", fontWeight: "500" }
              : { color: colors.subText },
          ]}
          numberOfLines={1}
        >
          {item.message}
        </Text>
      </View>
      <Text style={[styles.chatTime, { color: colors.subText }]}>
        {item.time}
      </Text>
    </TouchableOpacity>
 

        )}
        ListEmptyComponent={
          <Text
            style={{
              textAlign: "center",
              color: theme === "dark" ? "#aaa" : "#666",
              marginTop: 20,
            }}
          >
            No messages yet.
          </Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
    paddingHorizontal: 20,
  },

  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 15,
  },

  /* 🔍 Search */
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 14,
    paddingHorizontal: 12,
    marginBottom: 18,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 10,
  },

  /* 📚 Floating Button */
  floatingButton: {
    position: "absolute",
    bottom: 25,
    alignSelf: "center",
    backgroundColor: "#6C63FF",
    padding: 16,
    borderRadius: 50,
    elevation: 6,
    zIndex: 10,
  },

  /* 💬 Chat List Item */
  chatItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    borderRadius: 16,
    marginBottom: 12,
  },

  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginRight: 12,
  },

  chatInfo: {
    flex: 1,
  },

  chatName: {
    fontSize: 16,
    fontWeight: "600",
  },

  chatMessage: {
    marginTop: 4,
  },

  chatTime: {
    fontSize: 12,
  },

  /* 📨 Chat Screen */
  chatContainer: {
    flex: 1,
  },

  chatHeader: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    paddingTop: 50,
    borderBottomWidth: 1,
    borderBottomColor: "#1f245c",
  },

  chatAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    marginHorizontal: 10,
  },

  messagesList: {
    flex: 1,
    padding: 16,
  },

  messageBubble: {
    padding: 12,
    borderRadius: 16,
    marginVertical: 6,
    maxWidth: "80%",
  },

  theirBubble: {
    alignSelf: "flex-start",
  },

  messageText: {
    fontSize: 14,
  },
});

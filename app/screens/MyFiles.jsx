// app/screens/MyFiles.jsx
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Alert,
  Modal,
  TextInput,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { auth } from "../../firebase/config";
import { useTheme } from "../context/ThemeContext";
import { themes } from "../theme/colors";
import { useNavigation } from "@react-navigation/native";

export default function MyFiles() {
  const navigation = useNavigation();
  const { theme } = useTheme();
  const colors = themes[theme];

  const [requests, setRequests] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);

  // Load requests from AsyncStorage
  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(async (user) => {
      if (!user) return;
      try {
        const key = `requests_${user.uid}`;
        const stored = await AsyncStorage.getItem(key);
        if (stored) setRequests(JSON.parse(stored));
      } catch (e) {
        console.log("Failed to load files", e);
      }
    });

    return () => unsubscribe();
  }, []);

  // Save requests to AsyncStorage
  const saveRequests = async (newRequests) => {
    const user = auth.currentUser;
    if (!user) return;
    try {
      await AsyncStorage.setItem(
        `requests_${user.uid}`,
        JSON.stringify(newRequests)
      );
    } catch (e) {
      console.log("Failed to save files", e);
    }
  };

  // Delete a file
  const handleDelete = (id) => {
    Alert.alert(
      "Delete File",
      "Are you sure you want to delete this file?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => {
            const updated = requests.filter((r) => r.id !== id);
            setRequests(updated);
            saveRequests(updated);
          },
        },
      ]
    );
  };

  // Open modal to view/edit
  const openFile = (file) => {
    setSelectedFile(file);
    setModalVisible(true);
  };

  // Save edits
  const handleSave = () => {
    const updated = requests.map((r) =>
      r.id === selectedFile.id ? selectedFile : r
    );
    setRequests(updated);
    saveRequests(updated);
    setModalVisible(false);
    setSelectedFile(null);
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Back Button */}
      <TouchableOpacity
        style={styles.backBtn}
        onPress={() => navigation.canGoBack() && navigation.goBack()}
      >
        <Ionicons name="arrow-back" size={26} color={colors.text} />
      </TouchableOpacity>

      <Text style={[styles.title, { color: colors.text }]}>My Files</Text>

      {requests.length === 0 ? (
        <Text style={[styles.empty, { color: colors.subText }]}>
          No files found.
        </Text>
      ) : (
        <FlatList
          data={requests}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingTop: 20 }}
          renderItem={({ item }) => (
            <TouchableOpacity
              onPress={() => openFile(item)}
              style={[styles.card, { backgroundColor: colors.card || "#fff" }]}
            >
              <View style={{ flex: 1 }}>
                <Text style={[styles.docTitle, { color: colors.text }]}>
                  {item.document || "Untitled Document"}
                </Text>
                <Text style={[styles.docInfo, { color: colors.subText }]}>
                  {item.firstName} {item.lastName} • {item.studentId}
                </Text>
                <Text style={[styles.docInfo, { color: colors.subText }]}>
                  Status: {item.status}
                </Text>
              </View>

              <TouchableOpacity onPress={() => handleDelete(item.id)}>
                <Ionicons name="trash" size={22} color="#f44336" />
              </TouchableOpacity>
            </TouchableOpacity>
          )}
        />
      )}

      {/* File Detail/Edit Modal */}
      <Modal visible={modalVisible} animationType="slide" transparent>
        <View
          style={[
            styles.modalOverlay,
            { backgroundColor: theme === "dark" ? "rgba(0,0,0,0.8)" : "rgba(0,0,0,0.3)" },
          ]}
        >
          <ScrollView contentContainerStyle={styles.modalContainer}>
            <Text style={[styles.modalTitle, { color: colors.text }]}>
              File Details
            </Text>

            {selectedFile && (
              <>
                {[
                  { label: "First Name", key: "firstName" },
                  { label: "Last Name", key: "lastName" },
                  { label: "Student ID", key: "studentId" },
                  { label: "Email", key: "email" },
                  { label: "Phone", key: "phone" },
                  { label: "Document Type", key: "document" },
                  { label: "Status", key: "status" },
                ].map((field) => (
                  <TextInput
                    key={field.key}
                    style={[
                      styles.input,
                      { backgroundColor: colors.input, color: colors.text },
                    ]}
                    placeholder={field.label}
                    value={selectedFile[field.key]}
                    onChangeText={(text) =>
                      setSelectedFile({ ...selectedFile, [field.key]: text })
                    }
                  />
                ))}
              </>
            )}

            <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
              <Text style={styles.saveText}>Save</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={{ marginTop: 10, alignSelf: "center" }}
              onPress={() => {
                setModalVisible(false);
                setSelectedFile(null);
              }}
            >
              <Text style={{ color: "#ccc" }}>Cancel</Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 20, paddingTop: 40 },
  backBtn: { marginBottom: 10 },
  title: { fontSize: 28, fontWeight: "bold" },
  empty: { textAlign: "center", marginTop: 50, fontSize: 16 },
  card: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 15,
    borderRadius: 10,
    marginBottom: 12,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ccc",
  },
  docTitle: { fontSize: 16, fontWeight: "bold" },
  docInfo: { fontSize: 13, marginTop: 2 },
  modalOverlay: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
  },
  modalContainer: {
    backgroundColor: "#2a2a2a",
    borderRadius: 20,
    padding: 20,
  },
  modalTitle: { fontSize: 22, fontWeight: "bold", marginBottom: 20 },
  input: {
    borderWidth: 1,
    borderColor: "#444",
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
    fontSize: 15,
  },
  saveBtn: {
    backgroundColor: "#4C6FFF",
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
  },
  saveText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
});

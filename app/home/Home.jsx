

import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Modal,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { auth } from "../../firebase/config";
import { useTheme } from "../context/ThemeContext";
import { themes } from "../theme/colors";
import { router } from "expo-router";


export default function Home({ }) {
  const user = auth.currentUser;
  const [currentTab, setCurrentTab] = useState("Processing");
  const [menuIndex, setMenuIndex] = useState(null);
  const [requests, setRequests] = useState([]);
  const [requestModalVisible, setRequestModalVisible] = useState(false);
  const { theme } = useTheme();
  const colors = themes[theme];

  const [formData, setFormData] = useState({
    id: null,
    firstName: "",
    lastName: "",
    studentId: "",
    email: "",
    phone: "",
    document: "",
    date: "",
    reason: "",
    status: "Requesting",
  });

  const resetForm = () => {
    setFormData({
      id: null,
      firstName: "",
      lastName: "",
      studentId: "",
      email: "",
      phone: "",
      document: "",
      date: "",
      reason: "",
      status: "Requesting",
    });
  };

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

  const saveRequests = async (newRequests) => {
    if (!user) return;
    const key = `requests_${user.uid}`;
    try {
      await AsyncStorage.setItem(key, JSON.stringify(newRequests));
    } catch (err) {
      console.error("Failed to save requests", err);
    }
  };

  const handleSubmit = () => {
    if (formData.id) {
      const updatedRequests = requests.map((r) =>
        r.id === formData.id ? { ...formData, status: r.status || "Processing" } : r
      );
      setRequests(updatedRequests);
      saveRequests(updatedRequests);
    } else {
      const id = Date.now().toString();
      const newRequest = {
        ...formData,
        id,
        status: "Processing",
      };
      const updated = [...requests, newRequest];
      setRequests(updated);
      saveRequests(updated);

      setTimeout(() => {
        setRequests((prev) => {
          const updated2 = prev.map((r) =>
            r.id === id
              ? {
                  ...r,
                  status: "To Receive",
                  date: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000)
                    .toISOString()
                    .split("T")[0],
                }
              : r
          );
          saveRequests(updated2);
          return updated2;
        });
      }, 5000);
    }

    setRequestModalVisible(false);
    resetForm();
  };

  const handleEdit = (item) => {
    setFormData(item);
    setRequestModalVisible(true);
    setMenuIndex(null);
  };

  const handleDelete = (id) => {
    const updated = requests.filter((r) => r.id !== id);
    setRequests(updated);
    saveRequests(updated);
    setMenuIndex(null);
  };

  const handleClaim = (id) => {
    const updated = requests.map((r) => (r.id === id ? { ...r, status: "Completed" } : r));
    setRequests(updated);
    saveRequests(updated);
  };

  const filteredRequests = requests.filter(
    (r) => r.status === currentTab || (currentTab === "Processing" && r.status === "Requesting")
  );

  const tabData = [
    { label: "Processing", icon: "settings-outline" },
    { label: "To Receive", icon: "mail-open-outline" },
    { label: "Completed", icon: "checkmark-done-outline" },
  ];

  const myTasks = {
    todo: { count: 2, started: 1 },
    inProgress: { count: 7, started: 2 },
  };

  const projects = [
    { id: 1, title: "Research Product", date: "23-05-2023", progress: 25, color: "#8e7cc3" },
    { id: 2, title: "Create Action Plan", date: "20-05-2023", progress: 75, color: "#ea9670" },
    { id: 3, title: "Design Preview", date: "15-05-2023", progress: 5, color: "#85c488" },
    { id: 4, title: "Wire-framing", date: "12-05-2023", progress: 60, color: "#6ba9e6" },
  ];

return (
  <View style={[styles.container, { backgroundColor: colors.background }]}>

      {/* eRegistrar Logo (same as Index) */}
<View style={styles.homeLogoContainer}>
  <View style={styles.logoRow}>
    <Text style={styles.logoE}>e</Text>
    <Text style={[styles.logoText, { color: colors.text }]}>Registrar</Text>

  </View>
</View>

      {/* Greeting */}
      <Text style={[styles.greeting, { color: colors.text }]}>
        Hey,{" "}
        <Text style={{ fontWeight: "bold", color: colors.text }}>
          {user ? user.displayName || "User" : "Guest"}
        </Text>
        !
      </Text>

      {/* Tabs */}
      <View style={styles.tabContainer}>
        {tabData.map((tab) => (
          <TouchableOpacity
            key={tab.label}
            onPress={() => setCurrentTab(tab.label)}
            style={styles.tab}
          >
           <Ionicons
  name={tab.icon}
  size={29}
  color={
    currentTab === tab.label
      ? tab.label === "Processing"
        ? "#4C6FFF"   // Processing = blue
        : "#2c18ab"   // others stay orange
      : "#777"
  }
/>

            <Text
              style={[
                styles.tabText,
                currentTab === tab.label && styles.activeTabText,
              ]}
            >
              {tab.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Request List */}
      <FlatList
        data={filteredRequests}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <View style={[styles.card, { backgroundColor: colors.card }]}>
            <View style={{ flex: 1 }}>
              <Text style={[styles.docTitle, { color: colors.text }]}>{item.document}</Text>
              <Text style={[styles.docInfo, { color: colors.subText }]}>
                {item.firstName} {item.lastName} • {item.studentId}
              </Text>
              <Text style={[styles.docInfo, { color: colors.subText }]}>Date: {item.date}</Text>
              <Text style={[styles.docInfo, { color: colors.subText }]}>Reason: {item.reason}</Text>
              <Text style={[styles.status, { color: colors.subText }]}>
                Status:{" "}
                <Text
                  style={{
                    color:
                      item.status === "Completed"
                        ? colors.success
                        : item.status === "To Receive"
                        ? colors.warning
                        : colors.processing,
                      fontWeight: "bold",
                  }}
                >
                  {item.status}
                </Text>
              </Text>
            </View>

            {item.status === "Processing" && (
              <View style={{ justifyContent: "center" }}>
                <TouchableOpacity onPress={() => setMenuIndex(index)}>
                  <Ionicons name="ellipsis-vertical" size={20} color="#bbb" />
                </TouchableOpacity>
                {menuIndex === index && (
                  <View style={styles.menu}>
                    <TouchableOpacity
                      onPress={() => handleEdit(item)}
                      style={styles.menuItem}
                    >
                      <Text style={styles.menuText}>Edit</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      onPress={() => handleDelete(item.id)}
                      style={styles.menuItem}
                    >
                      <Text style={[styles.menuText, { color: "#f44336" }]}>
                        Delete
                      </Text>
                    </TouchableOpacity>
                  </View>
                )}
              </View>
            )}

            {item.status === "To Receive" && (
              <TouchableOpacity
                style={styles.claimButton}
                onPress={() => handleClaim(item.id)}
              >
                <Text style={styles.claimText}>Claim</Text>
              </TouchableOpacity>
            )}
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No requests in this tab.</Text>
        }
      />

      {/* My Tasks Section */}
<View style={styles.taskBoxesContainer}>
  <TouchableOpacity
    style={[styles.taskBox, { backgroundColor: "#cce5ff" }]}
    onPress={() => router.push("/screens/MyFiles")}
  >
    <Ionicons name="folder" size={24} color="#000" />
    <Text style={styles.taskBoxLabel}>My Files</Text>
    <Text style={styles.taskBoxSub}>Access your files</Text>
  </TouchableOpacity>

  <TouchableOpacity
    style={[styles.taskBox, { backgroundColor: "#D8E983" }]}
    onPress={() => router.push("/screens/Courses")}
  >
    <Ionicons name="bag" size={24} color="#000" />
    <Text style={styles.taskBoxLabel}>Courses</Text>
    <Text style={styles.taskBoxSub}>View your courses</Text>
  </TouchableOpacity>

  <TouchableOpacity
    style={[styles.taskBox, { backgroundColor: "#fff3cd" }]}
    onPress={() => router.push("/screens/Enrollment")}
  >
    <Ionicons name="stats-chart" size={24} color="#000" />
    <Text style={styles.taskBoxLabel}>Enrollment</Text>
    <Text style={styles.taskBoxSub}>Manage enrollments</Text>
  </TouchableOpacity>
</View>


{/* New row with another 3 boxes */}
<View style={[styles.taskBoxesContainer, { marginTop: 10 }]}>
  <TouchableOpacity
    style={[styles.taskBox, { backgroundColor: "#f8d7da" }]}
    onPress={() =>  router.push("/screens/Clearance")}
  >
    <Ionicons name="checkmark-done-circle" size={24} color="#000" />
    <Text style={styles.taskBoxLabel}>Clearance</Text>
    <Text style={styles.taskBoxSub}>Manage clearances</Text>
  </TouchableOpacity>

  <TouchableOpacity
    style={[styles.taskBox, { backgroundColor: "#d1ecf1" }]}
    onPress={() => router.push("/screens/Trash")}
  >
    <Ionicons name="trash" size={24} color="#000" />
    <Text style={styles.taskBoxLabel}>Trash</Text>
    <Text style={styles.taskBoxSub}>Deleted items</Text>
  </TouchableOpacity>

  <TouchableOpacity
    style={[styles.taskBox, { backgroundColor: "#e2e3e5" }]}
    onPress={() => router.push("/screens/Pending")}
  >
    <Ionicons name="grid" size={24} color="#000" />
    <Text style={styles.taskBoxLabel}>Pending</Text>
    <Text style={styles.taskBoxSub}>View pending </Text>
  </TouchableOpacity>
</View>


      
     <View style={{ flex: 1 }}>


      {/* Floating Add Button */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => {
          resetForm();
          setRequestModalVisible(true);
        }}
      >
        <Ionicons name="add" size={22} color="white" />
      </TouchableOpacity>
    </View>
      {/* Request Modal */}
      <Modal visible={requestModalVisible} animationType="slide" transparent>
  <View
    style={[
      styles.modalOverlay,
      { backgroundColor: colors.overlay ?? "rgba(0,0,0,0.8)" },
    ]}
  >
    <View
      style={[
        styles.modalContainer,
        { backgroundColor: colors.card },
      ]}
    >
      <Text
        style={[
          styles.modalTitle,
          { color: colors.text },
        ]}
      >
        Document Request Form
      </Text>

      {[
        { placeholder: "First Name", key: "firstName" },
        { placeholder: "Last Name", key: "lastName" },
        { placeholder: "Student ID", key: "studentId" },
        { placeholder: "Email", key: "email" },
        { placeholder: "Phone", key: "phone" },
        { placeholder: "Document Type", key: "document" },
        { placeholder: "Date Requested", key: "date" },
      ].map((field) => (
        <TextInput
          key={field.key}
          style={[
            styles.input,
            {
              backgroundColor: colors.input,
              color: colors.text,
              borderColor: colors.border,
            },
          ]}
          placeholder={field.placeholder}
          placeholderTextColor={colors.subText}
          value={formData[field.key]}
          onChangeText={(text) =>
            setFormData({ ...formData, [field.key]: text })
          }
        />
      ))}

      <TextInput
        style={[
          styles.input,
          {
            height: 80,
            backgroundColor: colors.input,
            color: colors.text,
          },
        ]}
        placeholder="Reason for Request"
        placeholderTextColor={colors.subText}
        multiline
        value={formData.reason}
        onChangeText={(text) =>
          setFormData({ ...formData, reason: text })
        }
      />

      <TouchableOpacity
        style={[
          styles.submitButton,
          { backgroundColor: colors.primary },
        ]}
        onPress={handleSubmit}
      >
        <Text style={styles.submitButtonText}>
          {formData.id ? "Update" : "Submit"} Request
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => {
          setRequestModalVisible(false);
          resetForm();
        }}
        style={{ marginTop: 12 }}
      >
        <Text style={{ color: colors.subText, textAlign: "center" }}>
          Cancel
        </Text>
      </TouchableOpacity>
    </View>
  </View>
</Modal>

    </View>
  );
}


const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 20, paddingTop: 40 },
  greeting: { fontSize: 26, fontWeight: "600", marginBottom: 20 },
  sectionTitle: { fontSize: 20, fontWeight: "700", marginTop: 10, marginBottom: 10 },
  taskBoxesContainer: { flexDirection: "row", justifyContent: "space-between", marginBottom: 20 },
  taskBox: {
    flex: 1,
    padding: 20,
    borderRadius: 15,
    marginHorizontal: 5,
    alignItems: "center",
  },
  taskBoxLabel: { fontWeight: "700", fontSize: 13, marginTop: 8, color: "#000" },
  taskBoxSub: { fontSize: 10, color: "#000", marginTop: 4 },
  projectCard: {
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 15,
    marginBottom: 12,
  },
  projectTitle: { fontSize: 16, fontWeight: "600", color: "#000" },
  projectDate: { fontSize: 12, color: "#666" },
  progressBarBackground: {
    width: "100%",
    height: 6,
    backgroundColor: "#eee",
    borderRadius: 6,
    marginTop: 8,
  },
  progressBarFill: {
    height: 6,
    borderRadius: 6,
  },
  tabContainer: { flexDirection: "row", justifyContent: "space-around", marginTop: 20, marginBottom: 10 },
  tab: { alignItems: "center" },
  tabText: { fontSize: 18, color: "#777" },
 activeTabText: {
  color: "#4C6FFF",
  fontWeight: "bold",
},

  card: {
    flexDirection: "row",
    backgroundColor: "#f1e8e5ff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    borderLeftWidth: 4,
    borderLeftColor: "#082bf3",
    alignItems: "center",
    justifyContent: "space-between",
  },
  homeLogoContainer: {
  alignItems: "center",
  marginBottom: 10,
},

logoRow: {
  flexDirection: "row",
  alignItems: "center",
},

logoE: {
  color: "#4C6FFF",
  fontSize: 42,
  fontWeight: "bold",
  marginRight: 4,
  marginTop: 2
},

logoText: {
  color: "#FFFFFF",
  fontSize: 28,
  fontWeight: "700",
  marginTop: 10,
},

  docTitle: { fontSize: 16, fontWeight: "bold", color: "#000000ff" },
  docInfo: { color: "#000000ff", fontSize: 13, marginTop: 2 },
  status: { marginTop: 5, fontSize: 13, color: "#000000ff" },
  fab: {
  position: "absolute",
  bottom: 20,
  top: 0,
  alignSelf: "center",
  backgroundColor: "#4C6FFF",
  width: 60,
  height: 60,
  borderRadius: 30,
  justifyContent: "center",
  alignItems: "center",
  shadowColor: "#4C6FFF",
  shadowOffset: { width: 0, height: 6 },
  shadowOpacity: 0.3,
  shadowRadius: 6,
  elevation: 8,
},

  modalOverlay: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 20,
  },
  modalContainer: {
    padding: 25,
    borderRadius: 20,
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },


  input: {
    borderWidth: 1,
    borderColor: "#444",
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
    fontSize: 15,
    backgroundColor: "#3b3b3b",
    color: "#fff",
  },
  submitButton: {
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
  },


  submitButtonText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  menu: {
    position: "absolute",
    top: 25,
    right: 0,
    backgroundColor: "#2a2a2a",
    borderRadius: 6,
    elevation: 5,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    zIndex: 100,
    width: 100,
  },
  menuItem: { paddingHorizontal: 10, paddingVertical: 10, borderBottomColor: "#444", borderBottomWidth: 1 },
  menuText: { fontSize: 14, color: "#ccc" },
  emptyText: { color: "#999", textAlign: "center", marginTop: 50, fontSize: 16 },
  claimButton: {
    backgroundColor: "rgb(19, 19, 224)",
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 8,
    marginTop: 45,
  },
  claimText: { color: "#fff", fontWeight: "bold" },
});

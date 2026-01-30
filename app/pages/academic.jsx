// app/screens/Academic.jsx
import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { auth } from "../../firebase/config";
import { useTheme } from "../context/ThemeContext";
import { themes } from "../theme/colors";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

export default function Academic() {
  const navigation = useNavigation();
  const { theme } = useTheme();
  const colors = themes[theme];

  const [academicData, setAcademicData] = useState({
    studentId: "",
    program: "",
    yearLevel: "",
    gpa: "",
    courses: "",
  });

  // Load academic info
  useEffect(() => {
    const loadData = async () => {
      const user = auth.currentUser;
      if (!user) return;

      try {
        const stored = await AsyncStorage.getItem(`academic_${user.uid}`);
        if (stored) setAcademicData(JSON.parse(stored));
      } catch (e) {
        console.log("Failed to load academic info", e);
      }
    };

    loadData();
  }, []);

  // Save academic info
  const saveData = async () => {
    const user = auth.currentUser;
    if (!user) return;

    try {
      await AsyncStorage.setItem(
        `academic_${user.uid}`,
        JSON.stringify(academicData)
      );
      Alert.alert("Saved", "Your academic information has been updated.");
    } catch (e) {
      console.log("Failed to save academic info", e);
    }
  };

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.background }}
      contentContainerStyle={styles.content}
    >
      {/* Back Button */}
      <TouchableOpacity
        style={styles.backBtn}
        onPress={() => navigation.canGoBack() && navigation.goBack()}
      >
        <Ionicons name="arrow-back" size={26} color={colors.text} />
      </TouchableOpacity>

      <Text style={[styles.title, { color: colors.text }]}>
        Academic Information
      </Text>

      {[
        { label: "Student ID", key: "studentId" },
        { label: "Program", key: "program" },
        { label: "Year Level", key: "yearLevel" },
        { label: "GPA", key: "gpa" },
        { label: "Courses (comma separated)", key: "courses" },
      ].map((field) => (
        <TextInput
          key={field.key}
          style={[
            styles.input,
            {
              backgroundColor: colors.input,
              color: colors.text,
              borderColor: colors.subText,
            },
          ]}
          placeholder={field.label}
          placeholderTextColor={colors.subText}
          value={academicData[field.key]}
          onChangeText={(text) =>
            setAcademicData({ ...academicData, [field.key]: text })
          }
        />
      ))}

      <TouchableOpacity
        style={[styles.saveBtn, { backgroundColor: colors.primary }]}
        onPress={saveData}
      >
        <Text style={styles.saveText}>Save</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: 20,
  },
  backBtn: {
    marginBottom: 10,
    marginTop: 25,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
    fontSize: 16,
  },
  saveBtn: {
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
  },
  saveText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});

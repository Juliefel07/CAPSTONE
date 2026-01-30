// app/screens/Courses.jsx
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { auth } from "../../firebase/config";
import { useTheme } from "../context/ThemeContext";
import { themes } from "../theme/colors";
import { useRouter } from "expo-router";

export default function Courses() {
  const router = useRouter();
  const { theme } = useTheme();
  const colors = themes[theme];

  const user = auth.currentUser;
  const [courses, setCourses] = useState([]);

  // Load courses (simulated)
  useEffect(() => {
    const loadCourses = async () => {
      if (!user) return;
      try {
        const key = `courses_${user.uid}`;
        const stored = await AsyncStorage.getItem(key);
        if (stored) {
          setCourses(JSON.parse(stored));
        } else {
          // Example courses if nothing stored yet
          const exampleCourses = [
            { id: "1", name: "Mathematics", code: "MATH101", instructor: "Dr. Smith" },
            { id: "2", name: "Physics", code: "PHY101", instructor: "Dr. Johnson" },
            { id: "3", name: "Computer Science", code: "CS101", instructor: "Prof. Lee" },
          ];
          setCourses(exampleCourses);
          await AsyncStorage.setItem(key, JSON.stringify(exampleCourses));
        }
      } catch (e) {
        console.error("Failed to load courses", e);
      }
    };
    loadCourses();
  }, [user]);

  const handleCoursePress = (course) => {
    // Navigate to course details or alert for now
    alert(`Selected course: ${course.name} (${course.code})`);
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={{ paddingBottom: 40 }}
    >
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={26} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.title, { color: colors.text }]}>My Courses</Text>
      </View>

      {courses.length === 0 ? (
        <Text style={[styles.emptyText, { color: colors.subText }]}>
          No courses available.
        </Text>
      ) : (
        <FlatList
          data={courses}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingTop: 20 }}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[styles.card, { backgroundColor: colors.card }]}
              onPress={() => handleCoursePress(item)}
            >
              <View>
                <Text style={[styles.courseName, { color: colors.text }]}>
                  {item.name}
                </Text>
                <Text style={[styles.courseInfo, { color: colors.subText }]}>
                  {item.code} • Instructor: {item.instructor}
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={22} color={colors.subText} />
            </TouchableOpacity>
          )}
        />
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 20, paddingTop: 40 },
  header: { flexDirection: "row", alignItems: "center", marginBottom: 20 },
  title: { fontSize: 28, fontWeight: "bold", marginLeft: 10 },
  emptyText: { textAlign: "center", marginTop: 50, fontSize: 16 },
  card: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 15,
    borderRadius: 10,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#ccc",
  },
  courseName: { fontSize: 16, fontWeight: "bold" },
  courseInfo: { fontSize: 13, marginTop: 4 },
});

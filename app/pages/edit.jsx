// app/screens/EditProfile.jsx
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  Alert,
  ScrollView,
} from "react-native";
import { auth } from "../../firebase/config";
import { updateProfile } from "firebase/auth";
import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";
import { useTheme } from "../context/ThemeContext";
import { themes } from "../theme/colors";

export default function EditProfile() {
  const router = useRouter();
  const { theme } = useTheme();
  const colors = themes[theme];
  const user = auth.currentUser;

  const [photoURI, setPhotoURI] = useState(user?.photoURL || null);
  const [fullName, setFullName] = useState(user?.displayName || "");
  const [username, setUsername] = useState("");
  const [email] = useState(user?.email || "");
  const [biography, setBiography] = useState("");

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled) {
      setPhotoURI(result.assets[0].uri);
    }
  };

  const handleUpdate = async () => {
    try {
      await updateProfile(user, {
        displayName: fullName,
        photoURL: photoURI,
      });

      Alert.alert("Success", "Profile updated!");
      router.back();
    } catch (error) {
      Alert.alert("Error", error.message);
    }
  };

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.background }}
      contentContainerStyle={styles.container}
    >
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={26} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>
          Edit Profile
        </Text>
      </View>

      {/* Profile Photo */}
      <View style={styles.photoContainer}>
        <Image
          source={
            photoURI
              ? { uri: photoURI }
              : require("../../assets/images/default-profile.png")
          }
          style={[styles.photo, { borderColor: colors.primary }]}
        />
        <TouchableOpacity
          style={[styles.editIcon, { backgroundColor: colors.primary }]}
          onPress={pickImage}
        >
          <Ionicons name="pencil" size={18} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* Form */}
      <Text style={[styles.label, { color: colors.subText }]}>Name</Text>
      <TextInput
        style={[
          styles.input,
          { backgroundColor: colors.input, color: colors.text },
        ]}
        value={fullName}
        onChangeText={setFullName}
        placeholder="Your full name"
        placeholderTextColor={colors.subText}
      />

      <Text style={[styles.label, { color: colors.subText }]}>Username</Text>
      <TextInput
        style={[
          styles.input,
          { backgroundColor: colors.input, color: colors.text },
        ]}
        value={username}
        onChangeText={setUsername}
        placeholder="@username"
        placeholderTextColor={colors.subText}
        autoCapitalize="none"
      />

      <Text style={[styles.label, { color: colors.subText }]}>Email</Text>
      <TextInput
        style={[
          styles.input,
          {
            backgroundColor: colors.card,
            color: colors.subText,
          },
        ]}
        value={email}
        editable={false}
      />

      <Text style={[styles.label, { color: colors.subText }]}>Biography</Text>
      <TextInput
        style={[
          styles.input,
          styles.bioInput,
          { backgroundColor: colors.input, color: colors.text },
        ]}
        value={biography}
        onChangeText={setBiography}
        placeholder="Write a short bio"
        placeholderTextColor={colors.subText}
        multiline
      />

      {/* Update Button */}
      <TouchableOpacity
        style={[styles.updateButton, { backgroundColor: colors.primary }]}
        onPress={handleUpdate}
      >
        <Text style={styles.updateText}>UPDATE</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  backButton: {
    marginRight: 12,
    marginTop: 20,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "700",
    marginTop: 20,
  },
  photoContainer: {
    alignSelf: "center",
    marginBottom: 30,
    position: "relative",
  },
  photo: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 2,
  },
  editIcon: {
    position: "absolute",
    bottom: 0,
    right: 0,
    borderRadius: 15,
    padding: 6,
  },
  label: {
    fontWeight: "600",
    fontSize: 14,
    marginBottom: 6,
  },
  input: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 8,
    marginBottom: 15,
    fontSize: 16,
    borderWidth: 1,
    borderColor: "#444",
  },
  bioInput: {
    height: 80,
    textAlignVertical: "top",
  },
  updateButton: {
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
  },
  updateText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },
});

// app/auth/SignUp.jsx
import React, { useState } from "react";
import {
  View,
  TextInput,
  Text,
  TouchableOpacity,
  Alert,
  StyleSheet,
  Animated,
  Dimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "../../firebase/config";
import { setDoc, doc } from "firebase/firestore";
import { useRouter } from "expo-router";

export default function SignUp() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const router = useRouter();

  const { width, height } = Dimensions.get("window");

 
  const handleSignUp = async () => {
    if (password !== confirmPassword) {
      Alert.alert("Password Error", "Passwords do not match.");
      return;
    }

    try {
      const userCred = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCred.user;

      await setDoc(doc(db, "users", user.uid), {
        email: user.email,
        createdAt: new Date(),
      });

      router.replace("/home/Home");
    } catch (error) {
      Alert.alert("Signup Error", error.message);
    }
  };

  return (
    <View style={styles.fullScreenWrapper}>
      

      <View style={styles.container}>
        {/* LOGO */}
        <View style={styles.logoRow}>
          <Text style={styles.logoE}>e</Text>
          <Text style={styles.logoText}>Registrar</Text>
        </View>

        <Text style={styles.subtitle}>Create an Account</Text>

        <View style={styles.card}>
          <TextInput
            style={styles.input}
            placeholder="Email"
            placeholderTextColor="#aaa"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
          />
          <TextInput
            style={styles.input}
            placeholder="Password"
            placeholderTextColor="#aaa"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />
          <TextInput
            style={styles.input}
            placeholder="Confirm Password"
            placeholderTextColor="#aaa"
            secureTextEntry
            value={confirmPassword}
            onChangeText={setConfirmPassword}
          />

          <TouchableOpacity style={styles.signupBtn} onPress={handleSignUp}>
            <Text style={styles.btnText}>Sign Up</Text>
          </TouchableOpacity>

          <Text style={styles.signInText}>
            Already have an account?{" "}
            <Text
              style={styles.signInLink}
              onPress={() => router.replace("/auth/SignIn")}
            >
              Log In
            </Text>
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  fullScreenWrapper: { flex: 1, backgroundColor: "#0B132B" },
  container: { flex: 1, justifyContent: "center", alignItems: "center", paddingHorizontal: 20 },
  logoRow: { flexDirection: "row", alignItems: "center", marginBottom: 10 },
  logoE: {
    color: "#4C6FFF",
    fontSize: 40,
    fontWeight: "bold",
    marginRight: 4,
    marginTop: 20,
  },
  logoText: {   color: "#FFFFFF",
    fontSize: 36,
    fontWeight: "700",
    marginTop: 25, },
  subtitle: { fontSize: 20, color: "#ddd", marginBottom: 30, fontWeight: "600" },
  card: { width: "100%", backgroundColor: "#1E1E1E", padding: 20, borderRadius: 12 },
  input: { backgroundColor: "#2A2A2A", color: "#fff", padding: 12, borderRadius: 8, marginBottom: 15 },
  signupBtn: { backgroundColor: "#4C6FFF", paddingVertical: 14, borderRadius: 10 },
  btnText: { color: "#fff", textAlign: "center", fontWeight: "700", fontSize: 18 },
  signInText: { color: "#ccc", textAlign: "center", marginTop: 10 },
  signInLink: { color: "#4C6FFF", fontWeight: "700" },
});

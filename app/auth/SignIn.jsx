// app/auth/SignIn.jsx
import React, { useState } from "react";
import {
  View,
  TextInput,
  Text,
  TouchableOpacity,
  Alert,
  StyleSheet,
  Dimensions,
  Animated,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../firebase/config";
import { useRouter } from "expo-router";

export default function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const { width, height } = Dimensions.get("window");

 
  const handleSignIn = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      router.replace("/home/Home");
    } catch (error) {
      Alert.alert("Login Error", error.message);
    }
  };

  return (
    <View style={styles.container}>
      
      {/* LOGO */}
      <View style={styles.logoRow}>
        <Text style={styles.logoE}>e</Text>
        <Text style={styles.logoText}>Registrar</Text>
      </View>

      <Text style={styles.subtitle}>Welcome Back!</Text>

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
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <TouchableOpacity style={styles.loginBtn} onPress={handleSignIn}>
          <Text style={styles.btnText}>Log In</Text>
        </TouchableOpacity>

        <Text style={styles.signUpText}>
          Don't have an account?{" "}
          <Text
            style={styles.signUpLink}
            onPress={() => router.replace("/auth/SignUp")}
          >
            Sign Up
          </Text>
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0B132B",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  logoRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  logoE: {
    color: "#4C6FFF",
    fontSize: 40,
    fontWeight: "bold",
    marginRight: 4,
    marginTop: 20,
  },
  logoText: {
    color: "#FFFFFF",
    fontSize: 36,
    fontWeight: "700",
    marginTop: 25,
  },
  subtitle: {
    fontSize: 20,
    color: "#ddd",
    marginBottom: 30,
    fontWeight: "600",
  },
  card: {
    width: "100%",
    backgroundColor: "#1E1E1E",
    padding: 20,
    borderRadius: 12,
    elevation: 10,
  },
  input: {
    backgroundColor: "#2A2A2A",
    color: "#fff",
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderRadius: 8,
    marginBottom: 15,
    fontSize: 16,
  },
  loginBtn: {
    backgroundColor: "#4C6FFF",
    paddingVertical: 14,
    borderRadius: 10,
    marginBottom: 10,
  },
  btnText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 18,
  },
  signUpText: {
    color: "#ccc",
    textAlign: "center",
    fontSize: 15,
  },
  signUpLink: {
    color: "#4C6FFF",
    fontWeight: "bold",
    fontSize: 16,
  },
});

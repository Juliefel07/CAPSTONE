import React, { useEffect, useState, useRef } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Animated,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import { useRouter } from "expo-router";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../firebase/config";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";

export default function Index() {
  const router = useRouter();
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [user, setUser] = useState(null);



  if (checkingAuth) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#4C6FFF" />
      </View>
    );
  }

  const goToApp = () => {
    if (user) {
      router.replace("/home");
    } else {
      router.push("/auth/SignIn");
    }
  };

  return (
    <View style={styles.container}>
      
      {/* LOGO */}
      <View style={styles.logoContainer}>
        <View style={styles.logoRow}>
          <View style={styles.logoIcon}>
            <Text style={styles.logoE}>e</Text>
          </View>
          <Text style={styles.logoText}>Registrar</Text>
        </View>

        <Text style={styles.tagline}>
          Online Booking & Document Request System
        </Text>
      </View>

      {/* BUTTON */}
      <View style={styles.bottomButtons}>
        <TouchableOpacity style={styles.startBtn} onPress={goToApp}>
          <Text style={styles.startText}>Get Started</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    backgroundColor: "#0B132B",
    justifyContent: "center",
    alignItems: "center",
  },
  container: {
    flex: 1,
    backgroundColor: "#0B132B",
  },
  floatingIcon: {
    position: "absolute",
    opacity: 0.3,
  },
  logoContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  logoRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  logoIcon: {
    width: 72,
    height: 72,
    borderRadius: 36,
    
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  logoE: {
    color: "#4C6FFF",
    fontSize: 85,
    fontWeight: "bold",
    marginBottom: 50,
    marginTop: 30,
    marginLeft: 30,
  },
  logoText: {
    color: "#FFFFFF",
    fontSize: 40,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
  tagline: {
    marginTop: 12,
    fontSize: 16,
    color: "#CCCCCC",
    textAlign: "center",
  },
  bottomButtons: {
    marginBottom: 40,
    alignItems: "center",
  },
  startBtn: {
    backgroundColor: "#4C6FFF",
    paddingVertical: 14,
    paddingHorizontal: 50,
    borderRadius: 14,
  },
  startText: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 18,
  },
});

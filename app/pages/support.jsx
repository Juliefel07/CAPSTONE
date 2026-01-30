// app/screens/Support.jsx
import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Linking, ScrollView } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../context/ThemeContext";
import { themes } from "../theme/colors";
import { router } from "expo-router";

export default function Support() {
  const { theme } = useTheme();
  const colors = themes[theme];

  const openEmail = () => {
    Linking.openURL("mailto:support@schoolapp.com");
  };

  const openPhone = () => {
    Linking.openURL("tel:+1234567890");
  };

  return (
    <ScrollView contentContainerStyle={[styles.container, { backgroundColor: colors.background }]}>
      
      {/* Back Arrow */}
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => router.back()}
      >
        <Ionicons name="arrow-back" size={26} color={colors.text} />
      </TouchableOpacity>

      {/* Title */}
      <Text style={[styles.title, { color: colors.primary }]}>Support & Help</Text>

      <Text style={[styles.subtitle, { color: colors.subText }]}>
        If you encounter any issues or have questions, our support team is here to help!
      </Text>

      {/* Email Section */}
      <View style={[styles.section, { backgroundColor: colors.card }]}>
        <Ionicons name="mail-outline" size={28} color={colors.primary} />
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Email Support</Text>
        <Text style={[styles.sectionText, { color: colors.subText }]}>
          Send us an email and we will respond within 24 hours.
        </Text>
        <TouchableOpacity style={[styles.button, { backgroundColor: colors.primary }]} onPress={openEmail}>
          <Text style={[styles.buttonText, { color: colors.background }]}>Email Us</Text>
        </TouchableOpacity>
      </View>

      {/* Call Section */}
      <View style={[styles.section, { backgroundColor: colors.card }]}>
        <Ionicons name="call-outline" size={28} color={colors.primary} />
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Call Support</Text>
        <Text style={[styles.sectionText, { color: colors.subText }]}>
          Need immediate help? Call our support team during office hours (8 AM - 5 PM).
        </Text>
        <TouchableOpacity style={[styles.button, { backgroundColor: colors.primary }]} onPress={openPhone}>
          <Text style={[styles.buttonText, { color: colors.background }]}>Call Now</Text>
        </TouchableOpacity>
      </View>

      {/* FAQ Section */}
      <View style={[styles.section, { backgroundColor: colors.card }]}>
        <Ionicons name="help-circle-outline" size={28} color={colors.primary} />
        <Text style={[styles.sectionTitle, { color: colors.text }]}>FAQ</Text>
        <Text style={[styles.sectionText, { color: colors.subText }]}>
          Check our FAQ for answers to common questions about requests, academics, and messaging.
        </Text>
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    alignItems: "center",
  },
  backButton: {
    alignSelf: "flex-start",
    marginBottom: 10,
    marginTop: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    textAlign: "center",
    marginBottom: 20,
  },
  section: {
    borderRadius: 15,
    padding: 20,
    width: "100%",
    marginBottom: 20,
    alignItems: "center",
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    marginTop: 10,
    marginBottom: 5,
  },
  sectionText: {
    fontSize: 14,
    textAlign: "center",
    marginBottom: 10,
  },
  button: {
    paddingVertical: 10,
    paddingHorizontal: 25,
    borderRadius: 10,
    marginTop: 5,
  },
  buttonText: {
    fontWeight: "600",
    fontSize: 16,
  },
});

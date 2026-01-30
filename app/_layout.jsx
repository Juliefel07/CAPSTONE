// app/_layout.js
import { Stack } from "expo-router";
import { ThemeProvider } from "./context/ThemeContext";
import { NotificationsProvider } from "./context/NotificationsContext";
import { RequestModalProvider } from "./context/RequestModalContext";
export default function Layout() {
  return (
    <ThemeProvider>
      <NotificationsProvider>
        <RequestModalProvider>
        <Stack screenOptions={{ headerShown: false }}>
          {/* Authentication */}
          <Stack.Screen name="auth/SignIn" />
          <Stack.Screen name="auth/SignUp" />

          {/* Home & Profile */}
          <Stack.Screen name="home/Profile" />
          <Stack.Screen name="home/Home" />

          {/* Mail */}
          <Stack.Screen name="Mail" />

          {/* Academic & Support */}
          <Stack.Screen name="academic" />
          <Stack.Screen name="support" />

          {/* Notifications */}
          <Stack.Screen name="notifications" />

          {/* Add any other screens you create */}
        </Stack>
        </RequestModalProvider>
      </NotificationsProvider>
    </ThemeProvider>
  );
}

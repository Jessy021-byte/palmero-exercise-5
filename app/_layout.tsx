// app/_layout.tsx
import { Stack, useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { AuthProvider, useAuth } from "../hooks/useAuth";
import { ThemeProvider, useTheme } from "../hooks/useTheme";

function NavigationGuard() {
  const { user, isNewUser } = useAuth();
  const router = useRouter();

  useEffect(() => {
    const t = setTimeout(() => {
      if (!user) router.replace({ pathname: "/login" });
      else if (isNewUser) router.replace({ pathname: "/setup" } as any);
      else router.replace({ pathname: "/home" } as any);
    }, 0);
    return () => clearTimeout(t);
  }, [user, isNewUser]);

  return null;
}

function ThemedStatusBar() {
  const { theme, themeName } = useTheme();
  return (
    <StatusBar
      style={themeName === "dark" ? "light" : "dark"}
      backgroundColor={theme.colors.bg}
    />
  );
}

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <AuthProvider>
          <ThemedStatusBar />
          <NavigationGuard />
          <Stack screenOptions={{ headerShown: false }} />
        </AuthProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}

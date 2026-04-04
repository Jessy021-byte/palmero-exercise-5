// ═══════════════════════════════════════════════════════════════
// HOME SCREEN — Black Pink Asymmetric Dashboard Layout
// Left sidebar nav + main content w/ staggered floating cards.
// ═══════════════════════════════════════════════════════════════

import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import {
  Dimensions,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Fonts, Radii, Shadow, Spacing, Theme } from "../constants/theme";
import { useAuth } from "../hooks/useAuth";
import { useTheme } from "../hooks/useTheme";

const { width: screenWidth } = Dimensions.get("window");
const isWideScreen = screenWidth >= 768;
const sidebarWidth = isWideScreen ? screenWidth * 0.25 : 0;
const contentOffset = isWideScreen ? sidebarWidth : 0;

export default function HomeScreen() {
  const { user, logout } = useAuth();
  const { theme, themeName, toggleTheme } = useTheme();
  const styles = React.useMemo(() => makeStyles(theme), [theme]);
  const { colors, gradients } = theme;

  const firstName = user?.firstName ?? "";
  const lastName = user?.lastName ?? "";
  const hasName = firstName || lastName;
  const displayName = hasName
    ? `${firstName} ${lastName}`.trim()
    : (user?.email ?? "there");
  const shortName = hasName ? firstName || displayName : "You";
  const initials = hasName
    ? `${firstName[0] ?? ""}${lastName[0] ?? ""}`.toUpperCase()
    : (user?.email?.[0] ?? "?").toUpperCase();

  const navItems = [
    { icon: "home-outline" as const, label: "Home", active: true },
    { icon: "person-outline" as const, label: "Profile" },
    { icon: "flash-outline" as const, label: "Sessions" },
    { icon: "people-outline" as const, label: "Network" },
    { icon: "star-outline" as const, label: "Rewards" },
    { icon: "settings-outline" as const, label: "Settings" },
  ];

  const stats = [
    { icon: "flash-outline" as const, label: "Active Sessions", value: "12" },
    { icon: "star-outline" as const, label: "Loyalty Points", value: "1,247" },
    { icon: "people-outline" as const, label: "Connections", value: "89" },
  ];

  return (
    <LinearGradient
      colors={gradients.background}
      style={styles.gradient}
    >
      <SafeAreaView style={styles.safe}>
        {/* Sidebar */}
        {isWideScreen && (
          <View style={[styles.sidebar, { width: sidebarWidth }]}>
            <LinearGradient colors={gradients.primary} style={styles.sidebarGradient}>
              <Text style={styles.sidebarTitle}>Dashboard</Text>
            </LinearGradient>
            <ScrollView style={styles.navScroll}>
              {navItems.map((item, i) => (
                <TouchableOpacity key={item.label} style={styles.navItem}>
<View style={{minHeight:24, alignItems:'center'}}><Ionicons name={item.icon} size={20} color={colors.textIcon} /></View>
                  <Text style={styles.navLabel}>{item.label}</Text>
                </TouchableOpacity>
              ))}
              <TouchableOpacity style={styles.logoutItem} onPress={logout}>
                <Ionicons name="log-out-outline" as any size={20} color={colors.textSecondary} />
                <Text style={styles.navLabel}>Logout</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        )}

        {/* Main Content */}
        <ScrollView
          contentContainerStyle={[styles.scroll, { paddingLeft: contentOffset }]}
          showsVerticalScrollIndicator={false}
          style={isWideScreen ? { marginLeft: sidebarWidth } : {}}
        >
          {/* Hero + Stats Row */}
          <View style={styles.cardRow}>
            {/* You Card */}
            <View style={[styles.hero, { flex: 1 }]}> 
              {/* Glow orb */}
              <View style={styles.heroGlow} />
              <View style={[styles.heroCard, Shadow.card]}>
                <LinearGradient
                  colors={gradients.primary}
                  style={styles.heroAccent}
                />
                <View style={styles.topRow}>
                  <Text style={styles.heroLabel}>Welcome Back</Text>
                  <View style={styles.verifiedBadge}>
                    <Ionicons name="shield-checkmark" size={12} color={colors.pinkLight} />
                    <Text style={styles.verifiedText}>Verified</Text>
                  </View>
                </View>
                <Text style={styles.heroName}>{shortName}</Text>
                <Text style={styles.heroSub}>Your loyalty dashboard is ready</Text>
                <View style={styles.toggleRow}>
                  <Text style={styles.toggleLabel}>Theme: {themeName}</Text>
                  <TouchableOpacity style={styles.themeToggle} onPress={toggleTheme}>
                    <Text style={styles.themeToggleText}>
                      {themeName === "dark" ? "Switch to Light" : "Switch to Dark"}
                    </Text>
                  </TouchableOpacity>
                </View>
                {user?.avatar ? (
                  <Image source={{ uri: user.avatar }} style={styles.avatar} />
                ) : (
                  <LinearGradient
                    colors={gradients.button}
                    style={styles.avatarFallback}
                  >
                    <Text style={styles.avatarInit}>{initials}</Text>
                  </LinearGradient>
                )}
              </View>
            </View>

            {/* Stats Column */}
            <View style={styles.statsColumn}>
              <View style={styles.statsContainer}>
                {stats.map((stat) => (
                  <View
                    key={stat.label}
                    style={[styles.statCard, Shadow.pink]}
                  >
                    <View style={styles.statIconWrap}>
                      <Ionicons name={stat.icon} size={18} color={colors.pinkLight} />
                    </View>
                    <Text style={styles.statValue}>{stat.value}</Text>
                    <Text style={styles.statLabel}>{stat.label}</Text>
                  </View>
                ))}
              </View>
            </View>
          </View>

          {/* Quick Actions Grid */}
          <Text style={styles.sectionLabel}>Quick Actions</Text>
          <View style={styles.actionsGrid}>
            {[
              { icon: "qr-code-outline" as const, label: "Scan QR" },
              { icon: "gift-outline" as const, label: "Rewards" },
              { icon: "location-outline" as const, label: "Find Store" },
              { icon: "cafe-outline" as const, label: "Order" },

            ].map((action) => (
              <TouchableOpacity key={action.label} style={styles.actionCard}>
                <View style={styles.actionIcon}>
                  <Ionicons name={action.icon} size={24} color={colors.pink} />
                </View>
                <Text style={styles.actionLabel}>{action.label}</Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Dev Note */}
          {!isWideScreen && (
            <View style={styles.devNote}>
              <Ionicons name="code-outline" size={13} color={colors.textSecondary} />
              <Text style={styles.devText}>
                <Text style={styles.highlight}>Pro Tip:</Text> Sidebar becomes bottom nav on mobile.
              </Text>
            </View>
          )}
        </ScrollView>

        {/* Mobile Bottom Nav */}
        {!isWideScreen && (
          <View style={styles.bottomNav}>
            {navItems.slice(0, 4).map((item) => (
              <TouchableOpacity key={item.label} style={styles.bottomNavItem}>
                <Ionicons name={item.icon} size={24} color={colors.pinkLight} />
              </TouchableOpacity>
            ))}
          </View>
        )}
      </SafeAreaView>
    </LinearGradient>
  );
}

// ── Styles ───────────────────────────────────────────────────────
const makeStyles = (theme: Theme) => StyleSheet.create({
  cardRow: {
    flexDirection: "row",
    gap: Spacing.xl,
    marginBottom: Spacing.xxl,
    alignItems: "flex-start",
  },
  statsColumn: {
    flex: 1,
    alignItems: "center",
  },
  gradient: { flex: 1 },
  safe: { flex: 1 },

  // Sidebar
  sidebar: {
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    zIndex: 10,
    backgroundColor: theme.colors.bg,
    borderRightWidth: 1,
    borderColor: theme.colors.borderPink,
  },
  sidebarGradient: {
    padding: Spacing.xl,
    paddingBottom: Spacing.lg,
  },
  sidebarTitle: {
    color: theme.colors.white,
    fontSize: 20,
    fontWeight: "700",
    fontFamily: Fonts.display,
  },
  navScroll: { flex: 1 },
  navItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
    padding: Spacing.lg,
    paddingLeft: Spacing.xl,
    minHeight: 56,
  },
  navLabel: {
    color: theme.colors.textPrimary,
    fontSize: 14,
    fontFamily: Fonts.body,
    fontWeight: "500",
    lineHeight: 20,
  },
  logoutItem: {
    marginTop: "auto",
    paddingTop: Spacing.xl,
    borderTopWidth: 1,
    borderColor: theme.colors.border,
  },
  // Main scroll
  scroll: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.xxl * 2,
  },

  // Hero
  hero: {
    position: "relative",
    alignItems: "flex-end",
    marginBottom: Spacing.xxl,
  },
  heroGlow: {
    position: "absolute",
    width: 300,
    height: 300,
    borderRadius: 150,
    top: -100,
    right: -50,
    backgroundColor: theme.colors.pinkGlow,
    opacity: 0.35,
  },
  heroCard: {
    width: "100%",
    maxWidth: 400,
    backgroundColor: theme.colors.glass,
    borderWidth: 1,
    borderColor: theme.colors.borderPink,
    borderRadius: Radii.xl,
    padding: Spacing.xl,
    overflow: "hidden",
  },
  heroAccent: {
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    width: 4,
    borderTopLeftRadius: Radii.xl,
    borderBottomLeftRadius: Radii.xl,
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Spacing.sm,
  },
  heroLabel: {
    fontSize: 12,
    letterSpacing: 3,
    color: theme.colors.pinkLight,
    fontWeight: "700",
    fontFamily: Fonts.body,
  },
  heroName: {
    fontSize: 42,
    fontWeight: "800",
    color: theme.colors.textPrimary,
    fontFamily: Fonts.display,
    lineHeight: 48,
    marginBottom: Spacing.sm,
  },
  heroSub: {
    fontSize: 16,
    color: theme.colors.textSecondary,
    fontFamily: Fonts.body,
    lineHeight: 24,
    marginBottom: Spacing.sm,
  },
  toggleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
    marginBottom: Spacing.xl,
  },
  toggleLabel: {
    color: theme.colors.textSecondary,
    fontSize: 12,
    fontFamily: Fonts.body,
    textTransform: "uppercase",
    letterSpacing: 1.5,
  },
  themeToggle: {
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.lg,
    borderRadius: Radii.full,
    backgroundColor: theme.colors.bgCard,
    borderWidth: 1,
    borderColor: theme.colors.borderPink,
  },
  themeToggleText: {
    color: theme.colors.pinkLight,
    fontSize: 12,
    fontWeight: "700",
    fontFamily: Fonts.body,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 3,
    borderColor: theme.colors.pinkLight,
    alignSelf: "flex-end",
  },
  avatarFallback: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarInit: {
    color: theme.colors.white,
    fontSize: 24,
    fontWeight: "700",
  },
  verifiedBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: theme.colors.pinkPale,
    borderRadius: Radii.full,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: theme.colors.borderPink,
  },
  verifiedText: {
    color: theme.colors.pinkLight,
    fontSize: 12,
    fontWeight: "600",
  },

  // Stats
  statsContainer: {
    flex: 1,
    justifyContent: "space-between",
    gap: Spacing.lg,
  },
  statCard: {
    width: 170,
    backgroundColor: theme.colors.glass,
    borderWidth: 1,
    borderColor: theme.colors.borderPink,
    borderRadius: Radii.lg,
    padding: Spacing.lg,
    alignItems: "center",
    gap: 8,
  },
  statIconWrap: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.colors.pinkPale,
    borderWidth: 1,
    borderColor: theme.colors.borderPink,
    alignItems: "center",
    justifyContent: "center",
  },
  statValue: {
    fontSize: 24,
    fontWeight: "800",
    color: theme.colors.textPrimary,
  },
  statLabel: {
    fontSize: 11,
    color: theme.colors.textSecondary,
    textTransform: "uppercase",
    letterSpacing: 1,
  },

  // Actions
  sectionLabel: {
    fontSize: 12,
    color: theme.colors.textSecondary,
    fontFamily: Fonts.body,
    letterSpacing: 2.5,
    fontWeight: "700",
    marginBottom: Spacing.lg,
  },
  actionsGrid: {
    flexDirection: "row",
    justifyContent: "space-evenly",
    gap: Spacing.lg,
    width: "100%",
  },
  actionCard: {
    width: 140,
    height: 100,
    backgroundColor: theme.colors.glass,
    borderWidth: 1,
    borderColor: theme.colors.borderPink,
    borderRadius: Radii.lg,
    padding: Spacing.lg,
    alignItems: "center",
    justifyContent: "center",
  },
  actionIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: theme.colors.pinkPale,
    borderWidth: 1,
    borderColor: theme.colors.borderPink,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.sm,
  },
  actionLabel: {
    color: theme.colors.textPrimary,
    fontSize: 13,
    fontWeight: "600",
    textAlign: "center",
  },

  // Bottom Nav (mobile)
  bottomNav: {
    flexDirection: "row",
    backgroundColor: theme.colors.glass,
    borderTopWidth: 1,
    borderColor: theme.colors.borderPink,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.xl,
    justifyContent: "space-around",
  },
  bottomNavItem: {
    alignItems: "center",
    padding: Spacing.sm,
  },

  // Dev
  devNote: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: Spacing.sm,
    backgroundColor: theme.colors.glassInput,
    borderRadius: Radii.md,
    padding: Spacing.lg,
    marginTop: Spacing.xl,
  },
  devText: {
    flex: 1,
    fontSize: 13,
    color: theme.colors.textSecondary,
    fontFamily: Fonts.body,
    lineHeight: 20,
  },
  highlight: {
    color: theme.colors.pinkLight,
    fontWeight: "700",
  },
});


import React, { useState, useEffect } from "react";
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  ActivityIndicator 
} from "react-native";
import Icon from "react-native-vector-icons/MaterialIcons";
import LinearGradient from "react-native-linear-gradient";
import CustomHeader from "../components/CustomHeader";

export default function HomeScreen({ navigation }) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulating API fetch delay
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color="#1976D2" />
        <Text style={styles.loadingText}>Loading dashboard...</Text>
      </View>
    );
  }

  return (
    <View style={styles.main}>
      
      {/* Header */}
      <CustomHeader 
        title="Dashboard" 
        onMenuPress={() => navigation.openDrawer()} 
      />

      <ScrollView showsVerticalScrollIndicator={false}>

        {/* Gradient Welcome Card */}
        <LinearGradient 
          colors={["#1976D2", "#2196F3"]} 
          style={styles.headerCard}
        >
          <Text style={styles.headerTitle}>Welcome, Employee 👋</Text>
          <Text style={styles.headerSub}>Here’s your daily overview</Text>
        </LinearGradient>

        {/* Quick Actions */}
        <View style={styles.quickRow}>

          <TouchableOpacity 
            style={styles.quickCard}
            activeOpacity={0.7}
            onPress={() => navigation.navigate("Apply Leave")}
          >
            <View style={styles.iconWrap}>
              <Icon name="event-note" size={30} color="#1976D2" />
            </View>
            <Text style={styles.quickText}>Apply Leave</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.quickCard}
            activeOpacity={0.7}
            onPress={() => navigation.navigate("Timesheet")}
          >
            <View style={styles.iconWrap}>
              <Icon name="timer" size={30} color="#FF8C00" />
            </View>
            <Text style={styles.quickText}>Timesheet</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.quickCard}
            activeOpacity={0.7}
            onPress={() => navigation.navigate("Profile")}
          >
            <View style={styles.iconWrap}>
              <Icon name="person" size={30} color="#34C759" />
            </View>
            <Text style={styles.quickText}>My Profile</Text>
          </TouchableOpacity>

        </View>

        {/* Attendance Summary */}
        <Text style={styles.sectionTitle}>Today’s Attendance</Text>
        <View style={styles.card}>
          <View style={styles.row}>
            <Text style={styles.label}>Clock In</Text>
            <Text style={styles.value}>—</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Clock Out</Text>
            <Text style={styles.value}>—</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Working Hours</Text>
            <Text style={styles.value}>—</Text>
          </View>
        </View>

        {/* Leave Balance */}
        <Text style={styles.sectionTitle}>Leave Balance</Text>
        <View style={styles.leaveRow}>
          <View style={styles.leaveCard}>
            <Text style={styles.leaveCount}>7</Text>
            <Text style={styles.leaveTitle}>Casual</Text>
          </View>
          <View style={styles.leaveCard}>
            <Text style={styles.leaveCount}>3</Text>
            <Text style={styles.leaveTitle}>Sick</Text>
          </View>
          <View style={styles.leaveCard}>
            <Text style={styles.leaveCount}>6</Text>
            <Text style={styles.leaveTitle}>Privilege</Text>
          </View>
        </View>

        {/* Holidays */}
        <Text style={styles.sectionTitle}>Upcoming Holidays</Text>
        <View style={styles.card}>
          <Text style={styles.centerText}>No upcoming holidays</Text>
        </View>

        {/* Activity */}
        <Text style={styles.sectionTitle}>Recent Activity</Text>
        <View style={styles.card}>
          <Text style={styles.centerText}>No recent activity</Text>
        </View>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  main: { flex: 1, backgroundColor: "#F4F6F9" },
  loaderContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: "#444",
  },
  headerCard: {
    padding: 22,
    paddingTop: 28,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  headerTitle: { 
    color: "#fff", 
    fontSize: 23, 
    fontWeight: "700" 
  },
  headerSub: {
    color: "#e3e9f0",
    fontSize: 14,
    marginTop: 4,
  },

  sectionTitle: {
    marginTop: 20,
    marginLeft: 18,
    fontSize: 17,
    fontWeight: "600",
    color: "#444",
  },

  /* Quick Actions */
  quickRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: -20,
  },

  quickCard: {
    backgroundColor: "#fff",
    width: "28%",
    height: 110,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
    ...shadow,
  },

  iconWrap: {
    backgroundColor: "#EEF5FF",
    padding: 12,
    borderRadius: 14,
  },

  quickText: {
    marginTop: 8,
    fontSize: 13,
    fontWeight: "600",
    color: "#333",
  },

  /* Generic Cards */
  card: {
    backgroundColor: "#fff",
    marginHorizontal: 18,
    marginTop: 10,
    padding: 16,
    borderRadius: 16,
    ...shadow,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 6,
  },

  label: { fontSize: 15, color: "#555" },
  value: { fontSize: 15, fontWeight: "700", color: "#111" },

  /* Leave Cards */
  leaveRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginHorizontal: 18,
    marginTop: 12,
  },

  leaveCard: {
    width: "30%",
    backgroundColor: "#fff",
    paddingVertical: 20,
    borderRadius: 16,
    alignItems: "center",
    ...shadow,
  },

  leaveCount: { 
    fontSize: 22, 
    fontWeight: "700", 
    color: "#1976D2" 
  },
  leaveTitle: { 
    fontSize: 12, 
    marginTop: 6, 
    color: "#666" 
  },

  centerText: {
    fontSize: 14,
    color: "#777",
    textAlign: "center",
    paddingVertical: 10,
  },
});

/* Shared shadow style */
const shadow = {
  shadowColor: "#000",
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.12,
  shadowRadius: 3,
  elevation: 4,
};

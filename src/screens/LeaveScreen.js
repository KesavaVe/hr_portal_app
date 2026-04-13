import React from "react";
import { View, Text, TouchableOpacity, FlatList, StyleSheet } from "react-native";
import CustomHeader from "../components/CustomHeader";
import Icon from "react-native-vector-icons/MaterialIcons";

const HISTORY = [
  { id: "1", type: "Casual Leave", date: "2025-09-10", status: "Approved" },
  { id: "2", type: "Sick Leave", date: "2025-08-03", status: "Rejected" },
  { id: "3", type: "Privilege Leave", date: "2025-08-01", status: "Pending" },
  { id: "4", type: "Sick Leave", date: "2025-07-22", status: "Approved" },
  { id: "5", type: "Casual Leave", date: "2025-07-10", status: "Pending" },
 
];

export default function LeaveScreen({ navigation }) {
  const recentHistory = HISTORY.slice(0, 10);

  const getStatusColor = (status) => {
    switch (status) {
      case "Approved": return "#2E7D32";
      case "Rejected": return "#C62828";
      case "Pending": return "#EF6C00";
      default: return "#555";
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#F5F5F5" }}>
      <CustomHeader title="Leave Summary" onMenuPress={() => navigation.openDrawer()} />

      <View style={{ padding: 16 }}>
        
        {/* Leave Balance */}
        <Text style={styles.sectionTitle}>Leave Balance</Text>
        <View style={styles.balanceCard}>
          <View style={styles.balanceRow}>
            <Text style={styles.balanceLabel}>Casual Leave</Text>
            <Text style={styles.balanceValue}>5</Text>
          </View>

          <View style={styles.balanceRow}>
            <Text style={styles.balanceLabel}>Sick Leave</Text>
            <Text style={styles.balanceValue}>2</Text>
          </View>

          <View style={styles.balanceRow}>
            <Text style={styles.balanceLabel}>Privilege Leave</Text>
            <Text style={styles.balanceValue}>8</Text>
          </View>
        </View>

        {/* Recent History */}
        <Text style={styles.sectionTitle}>Recent Leave Requests</Text>

        <FlatList
          data={recentHistory}
          keyExtractor={(i) => i.id}
          renderItem={({ item }) => (
            <View style={styles.historyCard}>
              <View>
                <Text style={styles.historyType}>{item.type}</Text>
                <Text style={styles.historyDate}>{item.date}</Text>
              </View>

              <View style={[styles.statusChip, { backgroundColor: getStatusColor(item.status) + "22" }]}>
                <Text style={[styles.statusText, { color: getStatusColor(item.status) }]}>
                  {item.status}
                </Text>
              </View>
            </View>
          )}
        />

        {/* View More */}
        <TouchableOpacity
          style={styles.viewMoreBtn}
          onPress={() => navigation.navigate("LeaveHistory")}
        >
          <Text style={styles.viewMoreText}>View More →</Text>
        </TouchableOpacity>

        {/* Apply Leave */}
        <TouchableOpacity
          style={styles.applyBtn}
          onPress={() => navigation.navigate("Apply Leave")}
        >
          <Icon name="add-circle" size={20} color="#fff" />
          <Text style={styles.applyText}>Apply Leave</Text>
        </TouchableOpacity>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 10,
    color: "#333",
  },

  balanceCard: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 12,
    elevation: 3,
    marginBottom: 16,
  },

  balanceRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 8,
  },

  balanceLabel: { fontSize: 15, color: "#444" },
  balanceValue: { fontSize: 16, fontWeight: "600", color: "#1976D2" },

  historyCard: {
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 12,
    marginBottom: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    elevation: 2,
  },

  historyType: { fontSize: 15, fontWeight: "600", color: "#333" },
  historyDate: { fontSize: 12, color: "#777", marginTop: 3 },

  statusChip: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
    alignSelf: "center",
  },

  statusText: { fontSize: 13, fontWeight: "600" },

  viewMoreBtn: { marginTop: 10 },
  viewMoreText: { color: "#1976D2", fontWeight: "600" },

  applyBtn: {
    flexDirection: "row",
    backgroundColor: "#1976D2",
    padding: 12,
    borderRadius: 12,
    marginTop: 18,
    justifyContent: "center",
    alignItems: "center",
  },

  applyText: {
    color: "#fff",
    marginLeft: 6,
    fontWeight: "600",
    fontSize: 15,
  },
});

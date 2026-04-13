import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import CustomHeader from "../components/CustomHeader";
import Icon from "react-native-vector-icons/MaterialIcons";

const SUMMARY = {
  month: "February 2025",
  present: 15,
  wfh: 2,
  leave: 1,
  late: 1,
};

const RECORDS = [
  { date: "2025-02-01", status: "Present", in: "09:10", out: "18:15" },
  { date: "2025-02-02", status: "WFH", in: "09:30", out: "18:00" },
  { date: "2025-02-03", status: "Present", in: "09:05", out: "18:20" },
  { date: "2025-02-04", status: "Leave", in: "--", out: "--" },
];

export default function AttendanceScreen({ navigation }) {
  const getStatusColor = (s) => {
    if (s === "Present") return "#2E7D32";
    if (s === "WFH") return "#1976D2";
    if (s === "Leave") return "#C62828";
    return "#EF6C00";
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#F5F5F5" }}>
      <CustomHeader
        title="My Attendance"
        onMenuPress={() => navigation.openDrawer()}
      />

      <ScrollView style={{ padding: 16 }}>
        {/* Summary Card */}
        <View style={styles.summaryCard}>
          <Text style={styles.monthText}>{SUMMARY.month}</Text>

          <View style={styles.summaryRow}>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryNumber}>{SUMMARY.present}</Text>
              <Text style={styles.summaryLabel}>Present</Text>
            </View>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryNumber}>{SUMMARY.wfh}</Text>
              <Text style={styles.summaryLabel}>WFH</Text>
            </View>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryNumber}>{SUMMARY.leave}</Text>
              <Text style={styles.summaryLabel}>Leave</Text>
            </View>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryNumber}>{SUMMARY.late}</Text>
              <Text style={styles.summaryLabel}>Late</Text>
            </View>
          </View>
        </View>

        {/* This Week small row */}
        <Text style={styles.sectionTitle}>This Week</Text>
        <View style={styles.weekRow}>
          {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d, i) => (
            <View key={i} style={styles.weekDayBox}>
              <Text style={styles.weekDayText}>{d}</Text>
              {/* mock: mark some as present */}
              <Icon
                name="circle"
                size={10}
                color={i < 5 ? "#2E7D32" : "#ccc"}
                style={{ marginTop: 4 }}
              />
            </View>
          ))}
        </View>

        {/* Detailed Records */}
        <Text style={styles.sectionTitle}>Recent Records</Text>
        {RECORDS.map((r, idx) => (
          <View key={idx} style={styles.recordCard}>
            <View>
              <Text style={styles.recordDate}>{r.date}</Text>
              <Text style={styles.recordTime}>
                In: {r.in} | Out: {r.out}
              </Text>
            </View>
            <View
              style={[
                styles.statusChip,
                { backgroundColor: getStatusColor(r.status) + "22" },
              ]}
            >
              <Text
                style={{
                  color: getStatusColor(r.status),
                  fontWeight: "600",
                  fontSize: 12,
                }}
              >
                {r.status}
              </Text>
            </View>
          </View>
        ))}

        <View style={{ height: 30 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  summaryCard: {
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 16,
    elevation: 3,
    marginBottom: 12,
  },
  monthText: {
    fontSize: 15,
    fontWeight: "700",
    color: "#1976D2",
    marginBottom: 10,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  summaryItem: {
    alignItems: "center",
    flex: 1,
  },
  summaryNumber: {
    fontSize: 18,
    fontWeight: "700",
    color: "#333",
  },
  summaryLabel: {
    fontSize: 12,
    color: "#777",
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    marginTop: 10,
    marginBottom: 6,
    color: "#333",
  },
  weekRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 10,
    elevation: 2,
    marginBottom: 12,
  },
  weekDayBox: {
    alignItems: "center",
    flex: 1,
  },
  weekDayText: {
    fontSize: 12,
    color: "#555",
  },
  recordCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    elevation: 2,
    marginBottom: 8,
  },
  recordDate: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
  },
  recordTime: {
    fontSize: 12,
    color: "#777",
    marginTop: 4,
  },
  statusChip: {
    alignSelf: "center",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
  },
});

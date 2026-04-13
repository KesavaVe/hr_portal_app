import React, { useState } from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import CustomHeader from "../components/CustomHeader";
import Icon from "react-native-vector-icons/MaterialIcons";

const TRAININGS = [
  {
    id: 1,
    title: "React Native Advanced",
    trainer: "Abhishek Verma",
    date: "2025-02-20",
    status: "Open",
  },
  {
    id: 2,
    title: "Soft Skills & Communication",
    trainer: "Priya Sharma",
    date: "2025-02-15",
    status: "Enrolled",
  },
  {
    id: 3,
    title: "Secure Coding Practices",
    trainer: "Security Team",
    date: "2025-01-25",
    status: "Completed",
  },
];

export default function TrainingProgramScreen({ navigation }) {
  const [filter, setFilter] = useState("ALL");

  const filtered = TRAININGS.filter((t) =>
    filter === "ALL" ? true : t.status === filter
  );

  const statusColor = (s) => {
    if (s === "Open") return "#1976D2";
    if (s === "Enrolled") return "#EF6C00";
    return "#2E7D32";
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#F5F5F5" }}>
      <CustomHeader
        title="Training Programs"
        onMenuPress={() => navigation.openDrawer()}
      />

      <ScrollView style={{ padding: 16 }}>
        {/* Filter Chips */}
        <View style={styles.filterRow}>
          {["ALL", "Open", "Enrolled", "Completed"].map((f) => (
            <TouchableOpacity
              key={f}
              style={[
                styles.chip,
                filter === f && styles.chipActive,
              ]}
              onPress={() => setFilter(f)}
            >
              <Text
                style={[
                  styles.chipText,
                  filter === f && styles.chipTextActive,
                ]}
              >
                {f}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* List */}
        {filtered.map((t) => (
          <View key={t.id} style={styles.card}>
            <Text style={styles.title}>{t.title}</Text>
            <Text style={styles.subText}>Trainer: {t.trainer}</Text>
            <Text style={styles.subText}>Date: {t.date}</Text>

            <View style={styles.footerRow}>
              <View
                style={[
                  styles.statusChip,
                  { backgroundColor: statusColor(t.status) + "22" },
                ]}
              >
                <Text
                  style={{
                    color: statusColor(t.status),
                    fontSize: 12,
                    fontWeight: "600",
                  }}
                >
                  {t.status}
                </Text>
              </View>

              {t.status === "Open" && (
                <TouchableOpacity
                  style={styles.enrollBtn}
                  onPress={() => alert("Enroll API later")}
                >
                  <Icon name="school" size={16} color="#fff" />
                  <Text style={styles.enrollText}>Enroll</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        ))}

        <View style={{ height: 30 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  filterRow: {
    flexDirection: "row",
    marginBottom: 10,
    flexWrap: "wrap",
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#ccc",
    marginRight: 8,
    marginBottom: 6,
    backgroundColor: "#fff",
  },
  chipActive: {
    backgroundColor: "#1976D2",
    borderColor: "#1976D2",
  },
  chipText: {
    fontSize: 12,
    color: "#555",
  },
  chipTextActive: {
    color: "#fff",
    fontWeight: "600",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 14,
    elevation: 2,
    marginTop: 6,
  },
  title: {
    fontSize: 15,
    fontWeight: "700",
    color: "#333",
  },
  subText: {
    fontSize: 12,
    color: "#777",
    marginTop: 4,
  },
  footerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
    alignItems: "center",
  },
  statusChip: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
  },
  enrollBtn: {
    flexDirection: "row",
    backgroundColor: "#1976D2",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
    alignItems: "center",
  },
  enrollText: {
    color: "#fff",
    fontSize: 12,
    marginLeft: 4,
    fontWeight: "600",
  },
});

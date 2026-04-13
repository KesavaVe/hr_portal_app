import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import CustomHeader from "../components/CustomHeader";

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

// Just a mocked 5x7 calendar grid
const MOCK_DATES = [
  "", "", "", 1, 2, 3, 4,
  5, 6, 7, 8, 9, 10, 11,
  12, 13, 14, 15, 16, 17, 18,
  19, 20, 21, 22, 23, 24, 25,
  26, 27, 28, 29, 30, 31, "",
];

const EVENTS = [
  { date: "2025-02-10", title: "Team Meeting", type: "Meeting" },
  { date: "2025-02-14", title: "Company Townhall", type: "Event" },
  { date: "2025-02-26", title: "Holiday - Republic Day", type: "Holiday" },
];

export default function CalendarScreen({ navigation }) {
  return (
    <View style={{ flex: 1, backgroundColor: "#F5F5F5" }}>
      <CustomHeader
        title="Calendar"
        onMenuPress={() => navigation.openDrawer()}
      />

      <ScrollView style={{ padding: 16 }}>
        <Text style={styles.monthTitle}>February 2025</Text>

        {/* Week header */}
        <View style={styles.weekRow}>
          {DAYS.map((d) => (
            <Text key={d} style={styles.weekDay}>
              {d}
            </Text>
          ))}
        </View>

        {/* Calendar Grid */}
        <View style={styles.grid}>
          {MOCK_DATES.map((d, idx) => {
            const isToday = d === 10; // mock highlight
            return (
              <View
                key={idx}
                style={[
                  styles.dayCell,
                  isToday && styles.dayToday,
                ]}
              >
                <Text
                  style={[
                    styles.dayText,
                    isToday && { color: "#fff", fontWeight: "700" },
                  ]}
                >
                  {d || ""}
                </Text>
              </View>
            );
          })}
        </View>

        {/* Events List */}
        <Text style={styles.sectionTitle}>Upcoming Events</Text>
        {EVENTS.map((e, idx) => (
          <View key={idx} style={styles.eventCard}>
            <Text style={styles.eventTitle}>{e.title}</Text>
            <Text style={styles.eventDate}>{e.date}</Text>
            <Text style={styles.eventType}>{e.type}</Text>
          </View>
        ))}

        <View style={{ height: 30 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  monthTitle: {
    fontSize: 18,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 12,
    color: "#1976D2",
  },
  weekRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 6,
  },
  weekDay: {
    width: 40,
    textAlign: "center",
    fontWeight: "600",
    color: "#555",
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: 16,
  },
  dayCell: {
    width: "14.28%",
    aspectRatio: 1,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 4,
  },
  dayToday: {
    backgroundColor: "#1976D2",
    borderRadius: 999,
  },
  dayText: {
    fontSize: 13,
    color: "#333",
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    marginTop: 12,
    marginBottom: 8,
    color: "#333",
  },
  eventCard: {
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 12,
    elevation: 2,
    marginBottom: 8,
  },
  eventTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: "#333",
  },
  eventDate: {
    fontSize: 12,
    color: "#777",
    marginTop: 4,
  },
  eventType: {
    fontSize: 12,
    color: "#1976D2",
    marginTop: 4,
    fontWeight: "600",
  },
});

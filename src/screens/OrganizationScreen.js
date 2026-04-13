import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import CustomHeader from "../components/CustomHeader";
import Icon from "react-native-vector-icons/MaterialIcons";

export default function OrganizationScreen({ navigation }) {
  return (
    <View style={{ flex: 1, backgroundColor: "#F5F5F5" }}>
      <CustomHeader
        title="Organization"
        onMenuPress={() => navigation.openDrawer()}
      />

      <ScrollView style={{ padding: 16 }}>
        {/* Employee Card */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>You</Text>
          <View style={styles.row}>
            <Icon name="person" size={28} color="#1976D2" />
            <View style={{ marginLeft: 10 }}>
              <Text style={styles.name}>John Doe</Text>
              <Text style={styles.subText}>Senior Software Engineer</Text>
              <Text style={styles.subText}>Employee ID: EMP1025</Text>
            </View>
          </View>
        </View>

        {/* Reporting Manager */}
        <View style={styles.connector}>
          <View style={styles.line} />
          <Icon name="arrow-downward" size={20} color="#999" />
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Reporting Manager</Text>
          <View style={styles.row}>
            <Icon name="supervisor-account" size={28} color="#1976D2" />
            <View style={{ marginLeft: 10 }}>
              <Text style={styles.name}>Sarah Thompson</Text>
              <Text style={styles.subText}>Engineering Manager</Text>
              <Text style={styles.subText}>sarah.thompson@company.com</Text>
            </View>
          </View>
        </View>

        {/* Department Head */}
        <View style={styles.connector}>
          <View style={styles.line} />
          <Icon name="arrow-downward" size={20} color="#999" />
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Department Head</Text>
          <View style={styles.row}>
            <Icon name="business" size={28} color="#1976D2" />
            <View style={{ marginLeft: 10 }}>
              <Text style={styles.name}>Ramesh Kumar</Text>
              <Text style={styles.subText}>Head of IT</Text>
              <Text style={styles.subText}>it-head@company.com</Text>
            </View>
          </View>
        </View>

        {/* Team Members */}
        <Text style={styles.sectionTitle}>Your Team</Text>

        <View style={styles.teamGrid}>
          {["Alice", "Brian", "Deepak", "Meera"].map((n, idx) => (
            <View key={idx} style={styles.teamCard}>
              <Icon name="person" size={26} color="#1976D2" />
              <Text style={styles.teamName}>{n}</Text>
              <Text style={styles.teamRole}>Software Engineer</Text>
            </View>
          ))}
        </View>

        <View style={{ height: 30 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 16,
    elevation: 3,
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#1976D2",
    marginBottom: 8,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  name: {
    fontSize: 15,
    fontWeight: "600",
    color: "#333",
  },
  subText: {
    fontSize: 12,
    color: "#777",
    marginTop: 2,
  },
  connector: {
    alignItems: "center",
    marginVertical: 4,
  },
  line: {
    width: 2,
    height: 14,
    backgroundColor: "#ccc",
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    marginTop: 16,
    marginBottom: 8,
    color: "#333",
  },
  teamGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  teamCard: {
    width: "47%",
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 12,
    marginBottom: 10,
    alignItems: "center",
    elevation: 2,
  },
  teamName: {
    marginTop: 6,
    fontWeight: "600",
    color: "#333",
  },
  teamRole: {
    fontSize: 12,
    color: "#777",
    marginTop: 2,
  },
});

import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
} from "react-native";
import CustomHeader from "../components/CustomHeader";
import Icon from "react-native-vector-icons/MaterialIcons";

const HISTORY = [
  { id: 1, month: "Jan 2025", amount: "₹ 15,000", status: "Approved" },
  { id: 2, month: "Oct 2024", amount: "₹ 10,000", status: "Rejected" },
];

export default function AdvanceSalaryScreen({ navigation }) {
  const [amount, setAmount] = useState("");
  const [month, setMonth] = useState("");
  const [reason, setReason] = useState("");

  const getStatusColor = (s) => {
    if (s === "Approved") return "#2E7D32";
    if (s === "Rejected") return "#C62828";
    return "#EF6C00";
  };

  const submit = () => {
    // later integrate API
    alert("Advance Salary Request Submitted");
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#F5F5F5" }}>
      <CustomHeader
        title="Advance Salary"
        onMenuPress={() => navigation.openDrawer()}
      />

      <ScrollView style={{ padding: 16 }}>
        {/* Summary Card */}
        <View style={styles.summaryCard}>
          <Text style={styles.summaryTitle}>Eligibility Summary</Text>
          <Text style={styles.rowText}>Basic Salary: ₹ 40,000</Text>
          <Text style={styles.rowText}>Max Advance Allowed: ₹ 20,000</Text>
          <Text style={styles.rowText}>Outstanding Advance: ₹ 0</Text>
        </View>

        {/* Form */}
        <Text style={styles.sectionTitle}>Request Advance</Text>

        <Text style={styles.label}>Month *</Text>
        <TouchableOpacity
          style={styles.inputBox}
          onPress={() => alert("Integrate month picker")}
        >
          <Text style={styles.inputText}>
            {month || "Select Month (e.g. Feb 2025)"}
          </Text>
          <Icon name="arrow-drop-down" size={26} color="#555" />
        </TouchableOpacity>

        <Text style={styles.label}>Amount (₹) *</Text>
        <TextInput
          style={styles.textInput}
          placeholder="Enter requested amount"
          keyboardType="numeric"
          value={amount}
          onChangeText={setAmount}
        />

        <Text style={styles.label}>Reason *</Text>
        <TextInput
          style={styles.textArea}
          placeholder="Explain why you need advance salary..."
          multiline
          value={reason}
          onChangeText={setReason}
        />

        <TouchableOpacity style={styles.submitBtn} onPress={submit}>
          <Icon name="send" size={20} color="#fff" />
          <Text style={styles.submitText}>Submit Request</Text>
        </TouchableOpacity>

        {/* History */}
        <Text style={styles.sectionTitle}>Previous Requests</Text>
        {HISTORY.map((h) => (
          <View key={h.id} style={styles.historyCard}>
            <View>
              <Text style={styles.historyMonth}>{h.month}</Text>
              <Text style={styles.historyAmount}>{h.amount}</Text>
            </View>
            <View
              style={[
                styles.statusChip,
                { backgroundColor: getStatusColor(h.status) + "22" },
              ]}
            >
              <Text
                style={{
                  color: getStatusColor(h.status),
                  fontWeight: "600",
                  fontSize: 12,
                }}
              >
                {h.status}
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
    padding: 16,
    borderRadius: 14,
    elevation: 3,
    marginBottom: 14,
  },
  summaryTitle: {
    fontSize: 15,
    fontWeight: "700",
    marginBottom: 8,
    color: "#1976D2",
  },
  rowText: {
    fontSize: 13,
    color: "#444",
    marginTop: 2,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    marginTop: 10,
    marginBottom: 6,
    color: "#333",
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    marginTop: 10,
    marginBottom: 4,
    color: "#333",
  },
  inputBox: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 12,
    backgroundColor: "#fff",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#ddd",
    alignItems: "center",
  },
  inputText: {
    fontSize: 14,
    color: "#444",
  },
  textInput: {
    backgroundColor: "#fff",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#ddd",
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
  },
  textArea: {
    backgroundColor: "#fff",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#ddd",
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    height: 100,
    textAlignVertical: "top",
  },
  submitBtn: {
    flexDirection: "row",
    backgroundColor: "#1976D2",
    paddingVertical: 12,
    borderRadius: 12,
    marginTop: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  submitText: {
    color: "#fff",
    marginLeft: 6,
    fontWeight: "700",
    fontSize: 15,
  },
  historyCard: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 12,
    marginTop: 8,
    flexDirection: "row",
    justifyContent: "space-between",
    elevation: 2,
  },
  historyMonth: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
  },
  historyAmount: {
    fontSize: 13,
    color: "#777",
    marginTop: 3,
  },
  statusChip: {
    alignSelf: "center",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
  },
});

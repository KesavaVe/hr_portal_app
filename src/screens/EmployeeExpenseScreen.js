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

const EXPENSES = [
  { id: 1, category: "Travel", date: "2025-02-05", amount: "₹ 1,200", status: "Approved" },
  { id: 2, category: "Food", date: "2025-02-06", amount: "₹ 450", status: "Pending" },
];

export default function EmployeeExpenseScreen({ navigation }) {
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");

  const getStatusColor = (s) => {
    if (s === "Approved") return "#2E7D32";
    if (s === "Rejected") return "#C62828";
    return "#EF6C00";
  };

  const submit = () => {
    alert("Expense submitted (mock)");
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#F5F5F5" }}>
      <CustomHeader
        title="Employee Expense"
        onMenuPress={() => navigation.openDrawer()}
      />

      <ScrollView style={{ padding: 16 }}>
        <Text style={styles.sectionTitle}>New Expense</Text>

        <Text style={styles.label}>Category *</Text>
        <TouchableOpacity
          style={styles.inputBox}
          onPress={() => alert("Integrate category dropdown")}
        >
          <Text style={styles.inputText}>
            {category || "Select Category (Travel, Food, etc.)"}
          </Text>
          <Icon name="arrow-drop-down" size={26} color="#555" />
        </TouchableOpacity>

        <Text style={styles.label}>Date *</Text>
        <TouchableOpacity
          style={styles.inputBox}
          onPress={() => alert("Integrate date picker")}
        >
          <Text style={styles.inputText}>
            {date || "Select Date"}
          </Text>
          <Icon name="calendar-month" size={22} color="#1976D2" />
        </TouchableOpacity>

        <Text style={styles.label}>Amount (₹) *</Text>
        <TextInput
          style={styles.textInput}
          placeholder="Enter amount"
          keyboardType="numeric"
          value={amount}
          onChangeText={setAmount}
        />

        <Text style={styles.label}>Description</Text>
        <TextInput
          style={styles.textArea}
          placeholder="Add description..."
          multiline
          value={note}
          onChangeText={setNote}
        />

        <TouchableOpacity
          style={styles.uploadBtn}
          onPress={() => alert("Integrate file upload")}
        >
          <Icon name="upload-file" size={18} color="#1976D2" />
          <Text style={styles.uploadText}>Attach Bill / Receipt</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.submitBtn} onPress={submit}>
          <Text style={styles.submitText}>Submit Expense</Text>
        </TouchableOpacity>

        {/* Past expenses */}
        <Text style={styles.sectionTitle}>Previous Claims</Text>
        {EXPENSES.map((e) => (
          <View key={e.id} style={styles.expenseCard}>
            <View>
              <Text style={styles.expCategory}>{e.category}</Text>
              <Text style={styles.expDate}>{e.date}</Text>
            </View>
            <View style={{ alignItems: "flex-end" }}>
              <Text style={styles.expAmount}>{e.amount}</Text>
              <View
                style={[
                  styles.statusChip,
                  { backgroundColor: getStatusColor(e.status) + "22" },
                ]}
              >
                <Text
                  style={{
                    color: getStatusColor(e.status),
                    fontSize: 11,
                    fontWeight: "600",
                  }}
                >
                  {e.status}
                </Text>
              </View>
            </View>
          </View>
        ))}

        <View style={{ height: 30 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    marginTop: 8,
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
    height: 90,
    textAlignVertical: "top",
  },
  uploadBtn: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
  },
  uploadText: {
    marginLeft: 6,
    color: "#1976D2",
    fontWeight: "600",
    fontSize: 13,
  },
  submitBtn: {
    backgroundColor: "#1976D2",
    paddingVertical: 12,
    borderRadius: 12,
    marginTop: 16,
  },
  submitText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "700",
  },
  expenseCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 12,
    marginTop: 8,
    flexDirection: "row",
    justifyContent: "space-between",
    elevation: 2,
  },
  expCategory: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
  },
  expDate: {
    fontSize: 12,
    color: "#777",
    marginTop: 3,
  },
  expAmount: {
    fontSize: 14,
    fontWeight: "700",
    color: "#1976D2",
  },
  statusChip: {
    marginTop: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 20,
  },
});

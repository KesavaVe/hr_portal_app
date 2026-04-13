import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  ScrollView,
  Alert,
   Modal,
} from "react-native";
import CustomHeader from "../components/CustomHeader";
import Icon from "react-native-vector-icons/MaterialIcons";
import DateTimePickerModal from "react-native-modal-datetime-picker";

export default function ApplyLeaveScreen({ navigation }) {

  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  const [description, setDescription] = useState("");

  const [leaveType, setLeaveType] = useState("");
  const [reason, setReason] = useState("");

  const [showLeaveModal, setShowLeaveModal] = useState(false);
  const [showReasonModal, setShowReasonModal] = useState(false);

  const leaveOptions = ["Sick Leave", "Casual Leave", "Earned Leave"];
  const reasonOptions = ["Health Issue", "Personal Work", "Vacation", "Emergency"];


  const [pickerMode, setPickerMode] = useState(null);
  const [showPicker, setShowPicker] = useState(false);

  const openPicker = (mode) => {
    setPickerMode(mode);
    setShowPicker(true);
  };

  const onConfirm = (date) => {
    const formatted = date.toISOString().split("T")[0];

    if (pickerMode === "from") setFromDate(formatted);
    if (pickerMode === "to") setToDate(formatted);

    setShowPicker(false);
  };

  const onSubmit = () => {
    if (!leaveType || !fromDate || !toDate || !reason) {
      Alert.alert("Missing Fields", "Please fill all required fields.");
      return;
    }

    Alert.alert("Success", "Leave Applied Successfully!");
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#F5F5F5" }}>
      <CustomHeader
        title="Apply Leave"
        onMenuPress={() => navigation.openDrawer()}
      />

      <ScrollView style={{ padding: 16 }} showsVerticalScrollIndicator={false}>
        
        {/* LEAVE TYPE */}
   {/* LEAVE TYPE */}
<Text style={styles.label}>Leave Type *</Text>
<TouchableOpacity
  style={styles.inputBox}
  onPress={() => setShowLeaveModal(true)}
>
  <Text style={styles.inputText}>
    {leaveType || "Select Leave Type"}
  </Text>
  <Icon name="arrow-drop-down" size={26} color="#555" />
</TouchableOpacity>



        {/* FROM DATE */}
        <Text style={styles.label}>From Date *</Text>
        <TouchableOpacity
          style={styles.inputBox}
          onPress={() => openPicker("from")}
        >
          <Text style={styles.inputText}>
            {fromDate || "Select From Date"}
          </Text>
          <Icon name="calendar-month" size={24} color="#1976D2" />
        </TouchableOpacity>

        {/* TO DATE */}
        <Text style={styles.label}>To Date *</Text>
        <TouchableOpacity
          style={styles.inputBox}
          onPress={() => openPicker("to")}
        >
          <Text style={styles.inputText}>
            {toDate || "Select To Date"}
          </Text>
          <Icon name="calendar-month" size={24} color="#1976D2" />
        </TouchableOpacity>

        {/* REASON */}
    {/* REASON */}
<Text style={styles.label}>Reason *</Text>
<TouchableOpacity
  style={styles.inputBox}
  onPress={() => setShowReasonModal(true)}
>
  <Text style={styles.inputText}>
    {reason || "Select Reason"}
  </Text>
  <Icon name="arrow-drop-down" size={26} color="#555" />
</TouchableOpacity>


        {/* DESCRIPTION */}
        <Text style={styles.label}>Description (Optional)</Text>
        <TextInput
          style={styles.textArea}
          placeholder="Write leave description..."
          placeholderTextColor="#999"
          multiline
          value={description}
          onChangeText={setDescription}
        />

        {/* APPLY BUTTON */}
        <TouchableOpacity style={styles.submitBtn} onPress={onSubmit}>
          <Icon name="check-circle" size={22} color="#fff" />
          <Text style={styles.submitText}>Submit Leave</Text>
        </TouchableOpacity>
      </ScrollView>
{/* LEAVE TYPE MODAL */}
<Modal visible={showLeaveModal} transparent animationType="fade">
  <View style={styles.modalOverlay}>
    <View style={styles.modalBox}>
      {leaveOptions.map((item, index) => (
        <TouchableOpacity
          key={index}
          style={styles.modalItem}
          onPress={() => {
            setLeaveType(item);
            setShowLeaveModal(false);
          }}
        >
          <Text style={styles.modalText}>{item}</Text>
        </TouchableOpacity>
      ))}
    </View>
  </View>
</Modal>

{/* REASON MODAL */}
<Modal visible={showReasonModal} transparent animationType="fade">
  <View style={styles.modalOverlay}>
    <View style={styles.modalBox}>
      {reasonOptions.map((item, index) => (
        <TouchableOpacity
          key={index}
          style={styles.modalItem}
          onPress={() => {
            setReason(item);
            setShowReasonModal(false);
          }}
        >
          <Text style={styles.modalText}>{item}</Text>
        </TouchableOpacity>
      ))}
    </View>
  </View>
</Modal>


      {/* DATE PICKER */}
      <DateTimePickerModal
        isVisible={showPicker}
        mode="date"
        onConfirm={onConfirm}
        onCancel={() => setShowPicker(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  label: {
    fontSize: 15,
    fontWeight: "600",
    marginBottom: 6,
    color: "#333",
    marginTop: 12,
  },

  inputBox: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 14,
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
modalOverlay: {
  flex: 1,
  backgroundColor: "rgba(0,0,0,0.4)",
  justifyContent: "center",
  alignItems: "center",
},

modalBox: {
  backgroundColor: "#fff",
  width: "80%",
  borderRadius: 12,
  paddingVertical: 10,
  elevation: 5,
},

modalItem: {
  padding: 14,
  borderBottomWidth: 1,
  borderColor: "#eee",
},

modalText: {
  fontSize: 16,
  color: "#333",
},

  textArea: {
    backgroundColor: "#fff",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#ddd",
    padding: 14,
    height: 110,
    textAlignVertical: "top",
    fontSize: 14,
  },

  submitBtn: {
    flexDirection: "row",
    backgroundColor: "#1976D2",
    paddingVertical: 14,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 20,
  },

  submitText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
    marginLeft: 8,
  },
});

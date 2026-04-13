import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  TextInput,
  Modal,
} from "react-native";
import CustomHeader from "../components/CustomHeader";
import Icon from "react-native-vector-icons/MaterialIcons";
import DateTimePickerModal from "react-native-modal-datetime-picker";
import { MOCK_TIMESHEET } from "../mock/timesheetData";

// Dummy Leave Data
const LEAVES = {};
MOCK_TIMESHEET.leaves.forEach((l) => {
  LEAVES[l.date] = l.type;
});

// Project Names
const PROJECTS = MOCK_TIMESHEET.projects.map((p) => p.name);

export default function TimesheetScreen({ navigation }) {
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  const [showPicker, setShowPicker] = useState(false);
  const [weekDays, setWeekDays] = useState([]);

  const [currentProject, setCurrentProject] = useState("");
  const [projectEntries, setProjectEntries] = useState([]);

  // Modal Search
  const [modalVisible, setModalVisible] = useState(false);
  const [searchText, setSearchText] = useState("");

  const clearAll = () => {
    setFromDate("");
    setToDate("");
    setWeekDays([]);
    setCurrentProject("");
    setProjectEntries([]);
  };

  // Select Monday Only
  const openPicker = () => setShowPicker(true);

  const onConfirm = (date) => {
    let selected = new Date(date);
    let day = selected.getDay();

    if (day !== 1) {
      alert("Please select a Monday only!");
      setShowPicker(false);
      return;
    }

    const format = (d) => d.toISOString().split("T")[0];

    let monday = selected;
    let sunday = new Date(selected);
    sunday.setDate(monday.getDate() + 6);

    setFromDate(format(monday));
    setToDate(format(sunday));

    generateWeek(monday);

    setShowPicker(false);
  };

  const generateWeek = (monday) => {
    let days = [];

    for (let i = 0; i < 7; i++) {
      let d = new Date(monday);
      d.setDate(monday.getDate() + i);

      const f = d.toISOString().split("T")[0];

      days.push({
        label: d.toLocaleDateString("en-US", { weekday: "long" }),
        date: f,
        hours: "",
        leave: LEAVES[f] || "",
      });
    }

    setWeekDays(days);
  };

  const updateHours = (pIndex, dIndex, value) => {
    const updated = [...projectEntries];
    updated[pIndex].days[dIndex].hours = value;
    setProjectEntries(updated);
  };

  const addProject = () => {
    if (!currentProject) {
      alert("Select a project first");
      return;
    }

    setProjectEntries([
      ...projectEntries,
      { project: currentProject, days: [...weekDays] },
    ]);

    setCurrentProject("");
  };

  // Filter Projects in Modal
  const filteredProjects = PROJECTS.filter((p) =>
    p.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <View style={{ flex: 1, backgroundColor: "#F5F5F5" }}>
      <CustomHeader
        title="Timesheet"
        onMenuPress={() => navigation.openDrawer()}
      />

      <ScrollView style={{ padding: 16 }}>
        {/* Select Monday */}
        <Text style={styles.label}>Select Week (Monday only) *</Text>
        <TouchableOpacity style={styles.inputBox} onPress={openPicker}>
          <Text style={styles.inputText}>
            {fromDate ? `${fromDate} → ${toDate}` : "Select Week Start Date"}
          </Text>
          <Icon name="calendar-month" size={24} color="#1976D2" />
        </TouchableOpacity>

        <DateTimePickerModal
          isVisible={showPicker}
          mode="date"
          onConfirm={onConfirm}
          onCancel={() => setShowPicker(false)}
        />

        {/* Project Selection */}
        <Text style={styles.label}>Select Project *</Text>

        <TouchableOpacity
          style={styles.inputBox}
          onPress={() => setModalVisible(true)}
        >
          <Text style={styles.inputText}>
            {currentProject || "Select Project"}
          </Text>
          <Icon name="arrow-drop-down" size={26} color="#555" />
        </TouchableOpacity>

        {/* Add Project */}
        <TouchableOpacity style={styles.addBtn} onPress={addProject}>
          <Icon name="add-circle" size={22} color="#fff" />
          <Text style={styles.addBtnText}>Add Project</Text>
        </TouchableOpacity>

        {/* Project Tables */}
        {projectEntries.map((entry, entryIndex) => (
          <View key={entryIndex} style={styles.projectCard}>
            <Text style={styles.projectTitle}>{entry.project}</Text>

            {entry.days.map((d, i) => (
              <View key={i} style={styles.row}>
                <Text style={styles.dayLabel}>
                  {d.label} ({d.date})
                </Text>

                {d.leave ? (
                  <Text style={styles.leaveText}>{d.leave}</Text>
                ) : (
                  <TextInput
                    style={styles.hourInput}
                    placeholder="Hrs"
                    keyboardType="numeric"
                    value={d.hours}
                    onChangeText={(val) =>
                      updateHours(entryIndex, i, val)
                    }
                  />
                )}
              </View>
            ))}
          </View>
        ))}

        {/* Clear */}
        <TouchableOpacity style={styles.clearBtn} onPress={clearAll}>
          <Text style={styles.clearText}>Clear All</Text>
        </TouchableOpacity>

        {/* Submit */}
        <TouchableOpacity style={styles.submitBtn}>
          <Text style={styles.submitText}>Submit Timesheet</Text>
        </TouchableOpacity>

        <View style={{ height: 60 }} />
      </ScrollView>

      {/* ------------------ PROJECT SEARCH MODAL ------------------ */}
      <Modal visible={modalVisible} animationType="slide">
        <View style={styles.modalContainer}>
          {/* Header */}
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Select Project</Text>
            <TouchableOpacity onPress={() => setModalVisible(false)}>
              <Icon name="close" size={28} color="#000" />
            </TouchableOpacity>
          </View>

          {/* Search */}
          <TextInput
            placeholder="Search project..."
            style={styles.modalSearch}
            value={searchText}
            onChangeText={setSearchText}
          />

          {/* Project List */}
          <ScrollView>
            {filteredProjects.map((p, index) => (
              <TouchableOpacity
                key={index}
                style={styles.modalItem}
                onPress={() => {
                  setCurrentProject(p);
                  setModalVisible(false);
                  setSearchText("");
                }}
              >
                <Text style={styles.modalItemText}>{p}</Text>
              </TouchableOpacity>
            ))}

            {filteredProjects.length === 0 && (
              <Text style={styles.noResults}>No matching project</Text>
            )}
          </ScrollView>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  label: {
    fontSize: 15,
    fontWeight: "600",
    marginTop: 12,
    marginBottom: 4,
    color: "#333",
  },
  inputBox: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 14,
    backgroundColor: "#fff",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#ddd",
    marginBottom: 10,
    alignItems: "center",
  },
  inputText: {
    fontSize: 14,
    color: "#444",
  },
  addBtn: {
    backgroundColor: "#1976D2",
    flexDirection: "row",
    padding: 10,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 12,
  },
  addBtnText: {
    color: "#fff",
    marginLeft: 6,
    fontWeight: "600",
  },
  projectCard: {
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 12,
    marginVertical: 10,
    elevation: 3,
  },
  projectTitle: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 10,
    color: "#1976D2",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 8,
  },
  dayLabel: {
    fontSize: 14,
    color: "#333",
    width: "60%",
  },
  hourInput: {
    borderWidth: 1,
    borderColor: "#ddd",
    width: 60,
    padding: 6,
    borderRadius: 8,
    textAlign: "center",
  },
  leaveText: {
    color: "#D32F2F",
    fontWeight: "600",
  },
  clearBtn: {
    padding: 12,
    backgroundColor: "#eee",
    borderRadius: 10,
    marginTop: 10,
  },
  clearText: {
    textAlign: "center",
    fontSize: 14,
    color: "#333",
  },
  submitBtn: {
    backgroundColor: "#388E3C",
    paddingVertical: 14,
    borderRadius: 12,
    marginTop: 20,
  },
  submitText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "700",
  },

  // Modal Styles
  modalContainer: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 16,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "700",
  },
  modalSearch: {
    padding: 12,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    fontSize: 14,
    marginBottom: 12,
  },
  modalItem: {
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  modalItemText: {
    fontSize: 16,
    color: "#333",
  },
  noResults: {
    textAlign: "center",
    padding: 20,
    color: "#888",
  },
});

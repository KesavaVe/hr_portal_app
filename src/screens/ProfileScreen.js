import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import CustomHeader from "../components/CustomHeader";
import Icon from "react-native-vector-icons/MaterialIcons";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function ProfileScreen({ navigation }) {
  const [user, setUser] = useState(null);

  // Load user data from AsyncStorage
  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    const data = await AsyncStorage.getItem("user");
    if (data) {
      setUser(JSON.parse(data));
    }
  };

  // Safe fallback values
  const fullName = user?.name || "John Doe";
  const empId = user?.id ? `EMP${user.id}` : "EMP001";
  const email = user?.email || "john.doe@example.com";
  const role = user?.role || "Senior Software Engineer";

  return (
    <View style={{ flex: 1, backgroundColor: "#F5F5F5" }}>
      
      <CustomHeader title="Profile" onMenuPress={() => navigation.openDrawer()} />

      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 16 }}>
        
        {/* PROFILE CARD */}
        <View style={styles.profileCard}>
          <Image
            source={{ uri: "/mnt/data/d40f7021-d19e-48f8-905e-a52f4a7868c3.png" }}
            style={styles.profileImage}
          />

          {/* 👇 Dynamic value OR fallback */}
          <Text style={styles.name}>{fullName}</Text>

          <Text style={styles.empId}>Employee ID: {empId}</Text>

          <TouchableOpacity style={styles.editBtn}>
            <Icon name="edit" size={18} color="#1976D2" />
            <Text style={styles.editBtnText}>Edit Profile</Text>
          </TouchableOpacity>
        </View>

        {/* BASIC INFORMATION */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Basic Information</Text>

          <View style={styles.infoRow}>
            <Text style={styles.label}>Full Name</Text>
            <Text style={styles.value}>{fullName}</Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.label}>Gender</Text>
            <Text style={styles.value}>Male</Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.label}>Date of Birth</Text>
            <Text style={styles.value}>12 Aug 1995</Text>
          </View>
        </View>

        {/* JOB DETAILS */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Job Details</Text>

          <View style={styles.infoRow}>
            <Text style={styles.label}>Designation</Text>
            <Text style={styles.value}>{role}</Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.label}>Department</Text>
            <Text style={styles.value}>IT Department</Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.label}>Joining Date</Text>
            <Text style={styles.value}>15 Jan 2021</Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.label}>Reporting Manager</Text>
            <Text style={styles.value}>Mr. Ramesh Kumar</Text>
          </View>
        </View>

        {/* CONTACT INFORMATION */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Contact Information</Text>

          <View style={styles.infoRow}>
            <Text style={styles.label}>Email</Text>
            <Text style={styles.value}>{email}</Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.label}>Phone</Text>
            <Text style={styles.value}>+91 9876543210</Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.label}>Address</Text>
            <Text style={styles.value}>Hyderabad, Telangana, India</Text>
          </View>
        </View>

        {/* COMPANY DETAILS */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Company Information</Text>

          <View style={styles.infoRow}>
            <Text style={styles.label}>Employee Type</Text>
            <Text style={styles.value}>Full-time</Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.label}>Work Location</Text>
            <Text style={styles.value}>Hyderabad Office</Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.label}>Shift</Text>
            <Text style={styles.value}>General Shift</Text>
          </View>
        </View>

        <View style={{ height: 30 }} />

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  profileCard: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 16,
    alignItems: "center",
    elevation: 4,
    marginBottom: 16,
  },

  profileImage: {
    width: 110,
    height: 110,
    borderRadius: 55,
  },

  name: {
    fontSize: 20,
    fontWeight: "700",
    marginTop: 10,
    color: "#333",
  },

  empId: {
    fontSize: 14,
    color: "#777",
    marginBottom: 10,
  },

  editBtn: {
    flexDirection: "row",
    borderWidth: 1,
    borderColor: "#1976D2",
    borderRadius: 10,
    paddingVertical: 6,
    paddingHorizontal: 12,
    alignItems: "center",
    marginTop: 6,
  },
  editBtnText: {
    marginLeft: 6,
    color: "#1976D2",
    fontWeight: "600",
  },

  section: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 16,
    elevation: 2,
    marginBottom: 16,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 12,
    color: "#1976D2",
  },

  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 8,
  },

  label: {
    fontSize: 14,
    color: "#666",
  },

  value: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
  },
});

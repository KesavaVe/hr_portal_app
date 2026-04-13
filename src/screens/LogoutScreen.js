import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { CommonActions, useNavigation, useFocusEffect } from "@react-navigation/native";
import { logoutAPI } from "../api/AuthService";

export default function LogoutScreen() {
  const [visible, setVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigation = useNavigation();

  // Show modal automatically when screen opens
  useFocusEffect(
    React.useCallback(() => {
      setVisible(true);
    }, [])
  );

  const handleLogout = async () => {
    setLoading(true);

  try {
    const result = await logoutAPI(email, password);
    setLoading(false);

    console.log("Login Result:", result);

    if (!result || result.status !== "success") {
      setLoginError(result?.message || "Invalid username or password");
      return;
    }

    navigation.replace("MainApp");

  } catch (error) {
    setLoading(false);
    console.log("Login Error:", error);
    setLoginError("Unable to connect. Try again.");
  }
    await AsyncStorage.clear();
    setLoading(false);
    setVisible(false);

    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: "Login" }],
      })
    );
  };

  const closeModal = () => {
    setVisible(false);
    navigation.goBack(); // go back instead of logout
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={closeModal}
    >
      <View style={styles.overlay}>
        <View style={styles.modalContainer}>
          <Text style={styles.title}>Confirm Logout</Text>
          <Text style={styles.message}>
            Are you sure you want to logout?
          </Text>

          {loading ? (
            <ActivityIndicator size="large" />
          ) : (
            <View style={styles.buttonRow}>
              <TouchableOpacity style={styles.cancelBtn} onPress={closeModal}>
                <Text style={styles.cancelText}>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
                <Text style={styles.logoutText}>Logout</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  modalContainer: {
    width: "80%",
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 12,
    elevation: 10,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 10,
    textAlign: "center",
  },
  message: {
    fontSize: 16,
    textAlign: "center",
    marginBottom: 20,
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  cancelBtn: {
    backgroundColor: "#ddd",
    padding: 10,
    borderRadius: 10,
    width: "45%",
  },
  logoutBtn: {
    backgroundColor: "#e63946",
    padding: 10,
    borderRadius: 10,
    width: "45%",
  },
  cancelText: { textAlign: "center", fontSize: 16 },
  logoutText: { textAlign: "center", fontSize: 16, color: "#fff" },
});

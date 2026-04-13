import React from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import Icon from "react-native-vector-icons/MaterialIcons";

export default function ForgotPasswordScreen({ navigation }) {
  return (
    <LinearGradient
      colors={["#1976D2", "#63A4FF"]}
      style={styles.gradient}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={{ flex: 1, justifyContent: "center" }}
      >
        {/* Forgot Card */}
        <View style={styles.card}>
          <Text style={styles.title}>Forgot Password?</Text>
          <Text style={styles.subtitle}>
            Enter your registered email to receive a reset link.
          </Text>

          {/* Email Input */}
          <View style={styles.inputContainer}>
            <Icon name="email" size={22} color="#1976D2" style={{ marginRight: 8 }} />
            <TextInput
              placeholder="Enter Email"
              placeholderTextColor="#999"
              style={styles.input}
            />
          </View>

          {/* Reset Button */}
          <TouchableOpacity style={styles.btn}>
            <Text style={styles.btnText}>Send Reset Link</Text>
          </TouchableOpacity>

          {/* Back Navigation */}
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.backText}>← Back to Login</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
    paddingHorizontal: 20,
    justifyContent: "center",
  },

  card: {
    backgroundColor: "#fff",
    padding: 25,
    borderRadius: 20,
    elevation: 10,
    shadowColor: "#000",
  },

  title: {
    fontSize: 24,
    fontWeight: "700",
    textAlign: "center",
    color: "#1976D2",
    marginBottom: 8,
  },

  subtitle: {
    fontSize: 14,
    textAlign: "center",
    color: "#666",
    marginBottom: 20,
  },

  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ddd",
    backgroundColor: "#f8f8f8",
    borderRadius: 12,
    paddingHorizontal: 12,
    marginBottom: 15,
  },

  input: {
    flex: 1,
    height: 45,
    color: "#333",
  },

  btn: {
    backgroundColor: "#1976D2",
    paddingVertical: 14,
    borderRadius: 12,
    marginTop: 5,
  },

  btnText: {
    color: "#fff",
    fontSize: 16,
    textAlign: "center",
    fontWeight: "600",
  },

  backText: {
    marginTop: 15,
    textAlign: "center",
    color: "#1976D2",
    fontSize: 14,
    fontWeight: "500",
  },
});

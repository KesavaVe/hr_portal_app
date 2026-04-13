import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import Icon from "react-native-vector-icons/MaterialIcons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { loginAPI } from "../api/AuthService";

export default function LoginScreen({ navigation }) {
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [loginError, setLoginError] = useState("");

  const [loading, setLoading] = useState(false);

  // 🔥 Auto Login if Session Exists
  useEffect(() => {
    checkUserSession();
  }, []);

  const checkUserSession = async () => {
    const userSession = await AsyncStorage.getItem("user");
    if (userSession) {
      navigation.replace("MainApp");
    }
  };

  // 🔥 Login Function
 // Make sure correct path

const handleLogin = async () => {
  setEmailError("");
  setPasswordError("");
  setLoginError("");
  setLoading(true);

  try {
    const result = await loginAPI(email, password);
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
};


  return (
    <LinearGradient colors={["#1976D2", "#63A4FF"]} style={styles.gradient}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={{ flex: 1, justifyContent: "center" }}
      >
        {/* Logo */}
        <View style={{ alignItems: "center", marginBottom: 25 }}>
          <Image
            source={{
              uri: "/mnt/data/d40f7021-d19e-48f8-905e-a52f4a7868c3.png",
            }}
            style={{ width: 90, height: 90, borderRadius: 45 }}
          />
        </View>

        {/* Card */}
        <View style={styles.card}>
          <Text style={styles.title}>Welcome Back 👋</Text>
          <Text style={styles.subtitle}>Login to your HR Portal</Text>

          {/* Email */}
          <View style={styles.inputContainer}>
            <Icon name="email" size={22} color="#1976D2" style={{ marginRight: 8 }} />
            <TextInput
              placeholder="Email"
              style={styles.input}
              value={email}
              onChangeText={(text) => {
                setEmail(text);
                setEmailError("");
              }}
            />
          </View>
          {emailError ? <Text style={styles.error}>{emailError}</Text> : null}

          {/* Password */}
          <View style={styles.inputContainer}>
            <Icon name="lock" size={22} color="#1976D2" style={{ marginRight: 8 }} />
            <TextInput
              placeholder="Password"
              secureTextEntry={!passwordVisible}
              style={[styles.input, { flex: 1 }]}
              value={password}
              onChangeText={(text) => {
                setPassword(text);
                setPasswordError("");
              }}
            />
            <TouchableOpacity onPress={() => setPasswordVisible(!passwordVisible)}>
              <Icon
                name={passwordVisible ? "visibility" : "visibility-off"}
                size={22}
                color="#1976D2"
              />
            </TouchableOpacity>
          </View>
          {passwordError ? <Text style={styles.error}>{passwordError}</Text> : null}

          {loginError ? (
            <Text style={styles.errorCenter}>{loginError}</Text>
          ) : null}

          {/* Login Button */}
          <TouchableOpacity style={styles.loginBtn} onPress={handleLogin}>
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.loginText}>Login</Text>
            )}
          </TouchableOpacity>

          {/* Forgot Password */}
          <TouchableOpacity onPress={() => navigation.navigate("ForgotPassword")}>
            <Text style={styles.forgotText}>Forgot Password?</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

// --------------------- STYLES -------------------------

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
    elevation: 8,
  },

  title: {
    fontSize: 24,
    fontWeight: "700",
    textAlign: "center",
    color: "#1976D2",
  },

  subtitle: {
    fontSize: 14,
    textAlign: "center",
    color: "#666",
    marginBottom: 25,
  },

  inputContainer: {
    flexDirection: "row",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 12,
    paddingHorizontal: 12,
    backgroundColor: "#f8f8f8",
    marginBottom: 5,
    alignItems: "center",
  },

  input: {
    flex: 1,
    height: 45,
    color: "#333",
  },

  error: {
    fontSize: 12,
    color: "red",
    marginBottom: 10,
    marginLeft: 5,
  },

  errorCenter: {
    fontSize: 13,
    color: "red",
    textAlign: "center",
    marginBottom: 10,
  },

  loginBtn: {
    backgroundColor: "#1976D2",
    paddingVertical: 14,
    borderRadius: 12,
    marginTop: 10,
    alignItems: "center",
  },

  loginText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },

  forgotText: {
    color: "#1976D2",
    textAlign: "center",
    marginTop: 15,
  },
});

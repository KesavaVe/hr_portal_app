import React, { forwardRef, useImperativeHandle, useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, Animated, ActivityIndicator } from "react-native";

const SessionSnackbar = forwardRef((props, ref) => {
  const [visible, setVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const [slideAnim] = useState(new Animated.Value(100));

  useImperativeHandle(ref, () => ({
    showSnackbar() {
      setLoading(false);
      setVisible(true);

      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 350,
        useNativeDriver: false, // ⚠ Fix Android invisible animation issue
      }).start();

      setTimeout(() => {
        hideSnackbar();
      }, 5000);
    },

    setLoading: (value) => {
      setLoading(value);
      if (value) {
        setVisible(false);
      }
    },
  }));

  const hideSnackbar = () => {
    Animated.timing(slideAnim, {
      toValue: 100,
      duration: 300,
      useNativeDriver: false,
    }).start(() => setVisible(false));
  };

  // 🔥 FULL SCREEN LOADING OVERLAY
  if (loading) {
    return (
      <View style={styles.fullscreen}>
        <ActivityIndicator size="large" color="#1976D2" />
      </View>
    );
  }

  if (!visible) return null;

  return (
    <Animated.View style={[styles.container, { transform: [{ translateY: slideAnim }] }]}>
      <Text style={styles.text}>Session expired — Please login again</Text>
      <TouchableOpacity onPress={() => props.onLoginPress()}>
        <Text style={styles.action}>LOGIN</Text>
      </TouchableOpacity>
    </Animated.View>
  );
});

export default SessionSnackbar;

const styles = StyleSheet.create({
  fullscreen: {
    position: "absolute",
    top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: "rgba(255,255,255,0.8)",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 999,
  },
  container: {
    position: "absolute",
    bottom: 20,
    left: 10,
    right: 10,
    backgroundColor: "#1976D2",
    padding: 14,
    borderRadius: 8,
    flexDirection: "row",
    justifyContent: "space-between",
    elevation: 10,
  },
  text: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "600",
    flex: 1,
  },
  action: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "bold",
    marginLeft: 10,
  },
});

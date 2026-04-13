import React, { useRef } from "react";
import { NavigationContainer } from "@react-navigation/native";
import RootNavigator from "./src/navigation/RootNavigator";
import { setNavigationRef, setSnackbarRef } from "./src/api/ApiClient";
import SessionSnackbar from "./src/components/SessionSnackbar"; // 👈 Import Snackbar

export default function App() {
  const navigationRef = useRef(null);
  const snackbarRef = useRef(null);

  return (
    <>
      <NavigationContainer
        ref={(ref) => {
          navigationRef.current = ref;
          setNavigationRef(ref);
          setSnackbarRef(snackbarRef); // 👈 Register Snackbar globally
        }}
      >
        <RootNavigator />
      </NavigationContainer>

      {/* 👇 Snackbar Always Available At App Root */}
      <SessionSnackbar
        ref={snackbarRef}
        onLoginPress={() => {
          navigationRef.current?.navigate("Login");
        }}
      />
    </>
  );
}

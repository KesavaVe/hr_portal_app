import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect } from "react";
import { useNavigation } from "@react-navigation/native";

export default function AuthCheck() {
  const navigation = useNavigation();

  useEffect(() => {
    const checkLogin = async () => {
      const token = await AsyncStorage.getItem("token");

      if (token) {
        navigation.replace("MainApp");
      } else {
        navigation.replace("Login");
      }
    };

    checkLogin();
  }, []);

  return null;
}

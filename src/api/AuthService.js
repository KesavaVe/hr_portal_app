import { apiRequest } from "./ApiClient";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const loginAPI = async (email, password) => {
  const result = await apiRequest("/auth/apiLogin", "POST", {
    username: email,
    password: password,
  });

  if (!result || result.status !== "success") {
    return result;
  }

  if (result.data?.token) {
    await AsyncStorage.setItem("token", result.data.token);
    await AsyncStorage.setItem("user", JSON.stringify(result.data));
  }

  return result;
};

export const logoutAPI = async () => {
  const userData = await AsyncStorage.getItem("user");
  const user = JSON.parse(userData);

  await apiRequest("/auth/apiLogout", "POST", {
    user_id: user?.user_id,
  });

  await AsyncStorage.clear();
};

export const payslispAPI = async (limit = 10, offset = 0) => {
  return await apiRequest(
    `/apis/Payroll/list?limit=${limit}&offset=${offset}`,
    "GET"
  );
};







import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { CommonActions } from "@react-navigation/native";

let navigationRef = null;
let snackbarRef = null;

export const setNavigationRef = (ref) => {
  navigationRef = ref;
};

export const setSnackbarRef = (ref) => {
  snackbarRef = ref;
};

const BASE_URL = "https://portalapp.info";

const api = axios.create({
  baseURL: BASE_URL,
});

api.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const status = error?.response?.status;

if (status === 401) {
  console.log("401: Auto Logout");

   snackbarRef?.current?.setLoading(true);

  await AsyncStorage.clear();

  if (navigationRef) {
    navigationRef.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: "Login" }],
      })
    );
  }

  setTimeout(() => {
    snackbarRef?.current?.showSnackbar();
  }, 600);
}

    return Promise.reject(error);
  }
);

export const apiRequest = async (url, method, data = null) => {
  try {
    const res = await api({ url, method, data });
    return res.data;
  } catch (err) {
    return err?.response?.data || {
      status: "error",
      message: "Something went wrong!"
    };
  }
};

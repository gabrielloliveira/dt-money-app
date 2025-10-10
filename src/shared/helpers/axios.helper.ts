import { AxiosInstance } from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { ASYNC_STORAGE_KEY } from "@/context/auth.context";
import { IAuthenticateResponse } from "../interfaces/https/authenticate.response";

export function addTokenToRequest(axiosInstance: AxiosInstance) {
  axiosInstance.interceptors.request.use(async (config) => {
    const userdata = await AsyncStorage.getItem(ASYNC_STORAGE_KEY);
    if (userdata) {
      const { token } = JSON.parse(userdata) as IAuthenticateResponse;
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  });
}

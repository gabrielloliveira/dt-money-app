import { createContext, ReactNode, useContext, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { LoginFormParams } from "@/screens/Login/LoginForm";
import { RegisterFormParams } from "@/screens/Register/RegisterForm";
import * as authService from "@/shared/services/dt-money/auth.service";
import { IUser } from "@/shared/interfaces/user.interface";
import { IAuthenticateResponse } from "@/shared/interfaces/https/authenticate.response";

export type AuthContextType = {
  user: IUser | null;
  token: string | null;
  handleAuthenticate: (params: LoginFormParams) => Promise<void>;
  handleRegister: (params: RegisterFormParams) => Promise<void>;
  handleLogout: () => void;
  handleRestoreUserSession: () => Promise<string | null>;
};

export const ASYNC_STORAGE_KEY = "@dt-money-app:auth";

export const AuthContext = createContext<AuthContextType>(
  {} as AuthContextType,
);

export function AuthContextProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<IUser | null>(null);
  const [token, setToken] = useState<string | null>(null);

  async function handleAuthenticate(userData: LoginFormParams) {
    const { token, user } = await authService.authenticate(userData);
    await AsyncStorage.setItem(
      ASYNC_STORAGE_KEY,
      JSON.stringify({ user, token }),
    );
    setUser(user);
    setToken(token);
  }

  async function handleRegister(userData: RegisterFormParams) {
    const { token, user } = await authService.registerUser(userData);
    await AsyncStorage.setItem(
      ASYNC_STORAGE_KEY,
      JSON.stringify({ user, token }),
    );
    setUser(user);
    setToken(token);
  }

  async function handleLogout() {
    await AsyncStorage.removeItem(ASYNC_STORAGE_KEY);
    setUser(null);
    setToken(null);
  }

  async function handleRestoreUserSession() {
    const userData = await AsyncStorage.getItem(ASYNC_STORAGE_KEY);
    if (userData) {
      const { user, token } = JSON.parse(userData) as IAuthenticateResponse;
      setUser(user);
      setToken(token);
    }
    return userData;
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        handleAuthenticate,
        handleRegister,
        handleLogout,
        handleRestoreUserSession,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuthContext() {
  const context = useContext(AuthContext);
  return context;
}

import React, { createContext, useContext, useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const loadUser = async () => {
      try {
        const name = await AsyncStorage.getItem("username");
        if (name) setUser(name);
      } catch {
        // ignore load errors
      }
    };
    loadUser();
  }, []);

  const login = async (name, token) => {
    await AsyncStorage.setItem("username", name);
    await AsyncStorage.setItem("token", token);
    setUser(name);
  };

  const logout = async () => {
    await AsyncStorage.removeItem("username");
    await AsyncStorage.removeItem("token");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};

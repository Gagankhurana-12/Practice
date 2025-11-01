import React, { createContext, useContext, useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { View, Text, TextInput, Button, Alert } from "react-native";
import { useRouter } from "expo-router";
import api from "../services/api";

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

export default function Signup() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignup = async () => {
    if (!name.trim() || !email.trim() || !password) {
      Alert.alert("Error", "Please fill all fields");
      return;
    }

    setLoading(true);
    try {
      const res = await api.post("/signup", {
        name: name.trim(),
        email: email.trim().toLowerCase(),
        password,
      });
      Alert.alert("Success", res?.data?.message || "Account created successfully!");
      router.push("/");
    } catch (err) {
      const e = err || {};
      const message =
        (e.response && e.response.data && e.response.data.error) ||
        e.message ||
        "Signup failed";
      Alert.alert("Error", message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create Account</Text>
      <TextInput
        value={name}
        placeholder="Name"
        style={styles.input}
        onChangeText={setName}
        autoCapitalize="words"
      />
      <TextInput
        value={email}
        placeholder="Email"
        style={styles.input}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <TextInput
        value={password}
        placeholder="Password"
        secureTextEntry
        style={styles.input}
        onChangeText={setPassword}
        autoCapitalize="none"
      />
      <Button
        title={loading ? "Signing up..." : "Sign Up"}
        onPress={handleSignup}
        disabled={loading}
      />
      <Text style={styles.link} onPress={() => router.push("/")}>
        Already have an account? Log in
      </Text>
    </View>
  );
}

const styles = {
  container: { flex: 1, justifyContent: "center", padding: 20 },
  title: { fontSize: 28, fontWeight: "bold", marginBottom: 20 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    borderRadius: 8,
    marginBottom: 15,
  },
  link: { marginTop: 10, color: "blue" },
};

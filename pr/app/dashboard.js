import { View, Text, Button } from "react-native";
import { useAuth } from "../context/AuthContext";
import { useRouter } from "expo-router";

export default function Dashboard() {
  const { user, logout } = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    await logout();
    router.replace("/");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.greeting}>👋 Hello, {user || "User"}!</Text>
      <Button title="Logout" onPress={handleLogout} />
    </View>
  );
}

const styles = {
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  greeting: { fontSize: 24, fontWeight: "bold", marginBottom: 20 },
};

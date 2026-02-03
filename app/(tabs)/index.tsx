import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Dashboard() {
  const router = useRouter();
  const [nombre, setNombre] = useState("");

  useEffect(() => {
    const loadData = async () => {
      const storedNombre = await AsyncStorage.getItem("nombre");
      if (storedNombre) setNombre(storedNombre);
    };
    loadData();
  }, []);

  return (
    <View style={styles.container}>
      {/* 🔷 Franja azul superior */}
      <View style={styles.header}>
        <Text style={styles.headerText}>Veterinaria Grecia</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.subtitle}>
          Bienvenido{nombre ? `, ${nombre}` : ""} 👋
        </Text>
        <Text style={styles.text}>
          Este es tu panel principal. Desde aquí puedes acceder a los módulos del sistema.
        </Text>

        <View style={styles.grid}>
          <TouchableOpacity
            style={[styles.card, { backgroundColor: "#cce5ff" }]}
            onPress={() => router.push("/profile")}
          >
            <Text style={styles.icon}>👤</Text>
            <Text style={styles.cardText}>Perfil</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.card, { backgroundColor: "#d4edda" }]}
            onPress={() => router.push("/propietarios")}
          >
            <Text style={styles.icon}>📋</Text>
            <Text style={styles.cardText}>Propietarios</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.card, { backgroundColor: "#fff3cd" }]}
            onPress={() => router.push("/pacientes")}
          >
            <Text style={styles.icon}>🐾</Text>
            <Text style={styles.cardText}>Pacientes</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8f9fa" },
  header: {
    backgroundColor: "#007bff",
    paddingVertical: 20,
    paddingHorizontal: 10,
    alignItems: "center",
  },
  headerText: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "bold",
  },
  content: { padding: 20 },
  subtitle: { fontSize: 18, textAlign: "center", marginBottom: 10 },
  text: { fontSize: 14, textAlign: "center", color: "#6c757d", marginBottom: 20 },
  grid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-around" },
  card: {
    width: "30%",
    padding: 20,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 20,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  icon: { fontSize: 32, marginBottom: 10 },
  cardText: { fontSize: 16, fontWeight: "600", color: "#343a40" },
});
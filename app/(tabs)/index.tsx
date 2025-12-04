import { View, Text, StyleSheet, TouchableOpacity, Alert } from "react-native";
import { Link } from "expo-router";

export default function HomeScreen() {

  const sendEmergencyAlert = () => {
    Alert.alert(
      "🚨 Emergency Activated!",
      "Your location and audio alert have been sent to emergency contacts."
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Women Safety App</Text>

      {/* SOS BUTTON */}
      <TouchableOpacity style={styles.sosButton} onPress={sendEmergencyAlert}>
        <Text style={styles.sosText}>SOS</Text>
      </TouchableOpacity>

      {/* LINK TO VOICE KEYWORD DETECTION */}
      <Link href="/keyword-detection" style={styles.linkButton}>
        <Text style={styles.linkText}>🎤 Voice Keyword Detection</Text>
      </Link>

      <Text style={styles.note}>
        Press SOS or say "help" / "bachao" (simulation).
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
    padding: 20,
  },
  header: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
  },
  sosButton: {
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: "#d62828",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#d62828",
    shadowOpacity: 0.6,
    shadowOffset: { width: 0, height: 10 },
    shadowRadius: 20,
    elevation: 10,
    marginBottom: 30,
  },
  sosText: {
    color: "white",
    fontSize: 48,
    fontWeight: "bold",
  },
  linkButton: {
    backgroundColor: "#023047",
    padding: 15,
    borderRadius: 10,
    marginTop: 20,
  },
  linkText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
  note: {
    marginTop: 40,
    fontSize: 14,
    color: "#444",
  },
});

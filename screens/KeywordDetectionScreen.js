// MyApp/screens/KeywordDetectionScreen.js
import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, ActivityIndicator, Alert } from "react-native";
import { useRouter } from "expo-router";

export default function KeywordDetectionScreen() {
  const [listening, setListening] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // Simulate keyword detection after a random time (2–5s)
    const timeout = setTimeout(() => {
      setListening(false);

      // Show alert, then navigate back or to SOS route
      Alert.alert(
        "Keyword Detected",
        "A voice keyword was detected — triggering emergency actions.",
        [
          {
            text: "OK",
            onPress: () => {
              // if you have an SOS route you can navigate to it, e.g.:
              // router.push('/sos')
              router.back(); // go back to previous screen
            },
          },
        ],
        { cancelable: false }
      );
    }, Math.random() * 3000 + 2000);

    return () => clearTimeout(timeout);
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🎤 Voice Keyword Detection</Text>
      <Text style={styles.subtitle}>Listening for: “help”, “bachao”, “save me”</Text>

      <View style={styles.micContainer}>
        <ActivityIndicator size="large" color="#d62828" />
        <Text style={styles.listeningText}>
          {listening ? "Listening..." : "Keyword Detected"}
        </Text>
      </View>

      <Text style={styles.hint}>
        (This is a simulation — replace with a real hotword engine when you eject
        or use a native module.)
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center", padding: 20, backgroundColor: "#fff" },
  title: { fontSize: 26, fontWeight: "bold", marginBottom: 10, color: "#111" },
  subtitle: { fontSize: 16, color: "#555", marginBottom: 30 },
  micContainer: { alignItems: "center" },
  listeningText: { marginTop: 12, fontSize: 18, fontWeight: "600", color: "#d62828" },
  hint: { marginTop: 30, fontSize: 13, color: "#666", textAlign: "center" },
});

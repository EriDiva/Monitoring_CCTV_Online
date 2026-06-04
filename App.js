import React, { useEffect, useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  Image,
  StyleSheet,
  ActivityIndicator,
  StatusBar,
} from "react-native";

export default function App() {
  const [timestamp, setTimestamp] = useState(Date.now());
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setLoading(true);

      setTimestamp(Date.now());

      setTimeout(() => {
        setLoading(false);
      }, 500);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <Text style={styles.title}>Monitoring CCTV Online</Text>

      <View style={styles.cameraContainer}>
        {loading && (
          <View style={styles.loadingOverlay}>
            <ActivityIndicator size="large" color="#ffffff" />
            <Text style={styles.loadingText}>
              Menghubungkan Stream...
            </Text>
          </View>
        )}

        <Image
          source={{
            uri: `https://picsum.photos/900/600?random=${timestamp}`,
          }}
          style={styles.camera}
        />

        <View style={styles.liveBadge}>
          <Text style={styles.liveText}>🔴 LIVE</Text>
        </View>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.heading}>● CCTV Online</Text>

        <Text style={styles.text}>
          Status : Kamera Aktif
        </Text>

        <Text style={styles.text}>
          FPS : 30 Frame/s
        </Text>

        <Text style={styles.text}>
          Koneksi : Online
        </Text>

        <Text style={styles.text}>
          Lokasi : Area Parkir Gedung
        </Text>

        <Text style={styles.text}>
          Asynchronous Process :
        </Text>

        <Text style={styles.text}>
          Stream video diterima terus-menerus dari server.
        </Text>

        <Text style={styles.update}>
          Last Update :{" "}
          {new Date(timestamp).toLocaleTimeString()}
        </Text>
      </View>

      <View style={styles.explanation}>
        <Text style={styles.explanationTitle}>
          Penjelasan Asynchronous
        </Text>

        <Text style={styles.explanationText}>
          • UI tetap responsif saat stream berjalan.
        </Text>

        <Text style={styles.explanationText}>
          • Data video diterima di background.
        </Text>

        <Text style={styles.explanationText}>
          • Tampilan diperbarui otomatis setiap beberapa detik.
        </Text>

        <Text style={styles.explanationText}>
          • Main Thread tidak diblokir oleh proses streaming.
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f6fa",
  },

  title: {
    fontSize: 34,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 20,
    marginBottom: 20,
  },

  cameraContainer: {
    marginHorizontal: 15,
    borderRadius: 16,
    overflow: "hidden",
    backgroundColor: "#000",
    elevation: 5,
  },

  camera: {
    width: "100%",
    height: 260,
  },

  liveBadge: {
    position: "absolute",
    top: 12,
    left: 12,
    backgroundColor: "rgba(0,0,0,0.7)",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
  },

  liveText: {
    color: "#fff",
    fontWeight: "bold",
  },

  loadingOverlay: {
    position: "absolute",
    zIndex: 99,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
  },

  loadingText: {
    color: "#fff",
    marginTop: 10,
    fontSize: 14,
  },

  infoCard: {
    margin: 15,
    padding: 18,
    backgroundColor: "#fff",
    borderRadius: 16,
    elevation: 3,
  },

  heading: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 12,
  },

  text: {
    fontSize: 17,
    marginBottom: 6,
  },

  update: {
    marginTop: 10,
    fontSize: 16,
    fontWeight: "bold",
    color: "#2d3436",
  },

  explanation: {
    marginHorizontal: 15,
    padding: 18,
    backgroundColor: "#fff",
    borderRadius: 16,
    elevation: 3,
  },

  explanationTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
  },

  explanationText: {
    fontSize: 15,
    marginBottom: 5,
  },
});
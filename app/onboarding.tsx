import React from "react";
import { View, Text, StyleSheet, Image } from "react-native";
import { useRouter } from "expo-router";
import { Button } from "../src/components/Button";

export default function OnboardingScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.emoji}>🚀</Text>

        <Text style={styles.title}>Добро пожаловать!</Text>

        <Text style={styles.description}>
          Получите доступ к премиум-контенту и эксклюзивным функциям нашего
          приложения.
        </Text>

        <Text style={styles.features}>
          ✨ Без рекламы{"\n"}⭐ Премиум контент{"\n"}
          🔔 Приоритетная поддержка
        </Text>
      </View>

      <View style={styles.footer}>
        <Button title="Продолжить" onPress={() => router.push("/paywall")} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingHorizontal: 24,
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emoji: {
    fontSize: 80,
    marginBottom: 32,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 16,
  },
  description: {
    fontSize: 16,
    color: "#8E8E93",
    textAlign: "center",
    marginBottom: 32,
    lineHeight: 24,
  },
  features: {
    fontSize: 16,
    color: "#000",
    textAlign: "center",
    lineHeight: 32,
    marginBottom: 32,
  },
  footer: {
    paddingBottom: 40,
  },
});

import React from "react";
import { View, Text, StyleSheet, ScrollView, Alert } from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context"; // 👈 добавляем
import { useSubscription } from "../src/context/SubscriptionContext";
import { Button } from "../src/components/Button";

export default function MainScreen() {
  const router = useRouter();
  const { isSubscribed, resetSubscription } = useSubscription();

  const features = [
    { emoji: "🎬", title: "Премиум видео", desc: "Доступ ко всей библиотеке" },
    { emoji: "📚", title: "Статьи", desc: "Эксклюзивный контент" },
    { emoji: "🎧", title: "Подкасты", desc: "Без рекламы" },
    { emoji: "🔔", title: "Уведомления", desc: "Приоритетная поддержка" },
  ];

  const handleReset = () => {
    Alert.alert(
      "Сброс подписки",
      "Вы уверены? Это удалит данные о подписке и вернёт вас на экран онбординга.",
      [
        { text: "Отмена", style: "cancel" },
        {
          text: "Сбросить",
          style: "destructive",
          onPress: async () => {
            await resetSubscription();
            router.replace("/onboarding");
          },
        },
      ],
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={["bottom", "top"]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.greeting}>👋 Привет!</Text>
          <Text style={styles.title}>Ваша подписка активна</Text>
          {isSubscribed && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>PREMIUM</Text>
            </View>
          )}
        </View>

        <View style={styles.content}>
          <Text style={styles.sectionTitle}>Доступные функции</Text>

          {features.map((feature, index) => (
            <View key={index} style={styles.featureCard}>
              <Text style={styles.featureEmoji}>{feature.emoji}</Text>
              <View style={styles.featureInfo}>
                <Text style={styles.featureTitle}>{feature.title}</Text>
                <Text style={styles.featureDesc}>{feature.desc}</Text>
              </View>
            </View>
          ))}
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Наслаждайтесь премиум контентом! 🎉
          </Text>

          <View style={styles.resetContainer}>
            <Button
              title="🔄 Сбросить подписку (тест)"
              onPress={handleReset}
              variant="secondary"
            />
            <Text style={styles.resetHint}>Только для разработки</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  scrollContent: {
    // Убираем ручные insets.bottom/top — SafeAreaView сделал это за нас
    flexGrow: 1, // опционально: растягивает контент, чтобы футер был внизу при коротком списке
  },
  header: {
    paddingTop: 32, // уменьшаем, так как верхний отступ теперь контролируется вручную или SafeAreaView
    paddingHorizontal: 24,
    paddingBottom: 24,
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#E5E5EA",
  },
  greeting: {
    fontSize: 32,
    marginBottom: 8,
  },
  title: {
    fontSize: 20,
    fontWeight: "600",
    color: "#34C759",
  },
  badge: {
    backgroundColor: "#34C759",
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
    marginTop: 12,
  },
  badgeText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "700",
  },
  content: {
    padding: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 16,
  },
  featureCard: {
    flexDirection: "row",
    backgroundColor: "#F8F9FA",
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    alignItems: "center",
  },
  featureEmoji: {
    fontSize: 32,
    marginRight: 16,
  },
  featureInfo: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 4,
  },
  featureDesc: {
    fontSize: 14,
    color: "#8E8E93",
  },
  footer: {
    padding: 24,
    alignItems: "center",
  },
  footerText: {
    fontSize: 16,
    color: "#8E8E93",
    textAlign: "center",
    marginBottom: 24,
  },
  resetContainer: {
    borderTopWidth: 1,
    borderTopColor: "#E5E5EA",
    paddingTop: 24,
    alignItems: "center",
  },
  resetHint: {
    fontSize: 11,
    color: "#C7C7CC",
    marginTop: 8,
    fontStyle: "italic",
  },
});

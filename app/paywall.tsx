import React, { useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { Button } from "../src/components/Button";
import { SubscriptionCard } from "../src/components/SubscriptionCard";
import { useSubscription } from "../src/context/SubscriptionContext";

type PlanType = "month" | "year";

export default function PaywallScreen() {
  const router = useRouter();
  const { subscribe } = useSubscription();
  const [selectedPlan, setSelectedPlan] = useState<PlanType>("year");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubscribe = async () => {
    setIsLoading(true);
    await subscribe();
    setIsLoading(false);
    router.replace("/main");
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Выберите тариф</Text>
        <Text style={styles.subtitle}>
          Получите полный доступ ко всем функциям
        </Text>
      </View>

      <View style={styles.plans}>
        <SubscriptionCard
          title="Месяц"
          price="$9.99"
          period="$9.99 / месяц"
          isSelected={selectedPlan === "month"}
          onSelect={() => setSelectedPlan("month")}
        />

        <SubscriptionCard
          title="Год"
          price="$79.99"
          period="$6.67 / месяц"
          isSelected={selectedPlan === "year"}
          onSelect={() => setSelectedPlan("year")}
          badge="-33%"
        />
      </View>

      <View style={styles.savings}>
        <Text style={styles.savingsText}>
          💡 Вы экономите $40 в год с годовым планом
        </Text>
      </View>

      <View style={styles.footer}>
        <Button
          title={
            selectedPlan === "year" ? "Купить за $79.99" : "Купить за $9.99"
          }
          onPress={handleSubscribe}
          loading={isLoading}
        />

        <Text style={styles.terms}>
          Нажимая кнопку, вы соглашаетесь с условиями использования
        </Text>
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
  header: {
    paddingTop: 60,
    paddingBottom: 32,
    alignItems: "center",
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: "#8E8E93",
    textAlign: "center",
  },
  plans: {
    flexDirection: "row",
    marginBottom: 24,
  },
  savings: {
    backgroundColor: "#F0F8FF",
    padding: 16,
    borderRadius: 12,
    marginBottom: 24,
  },
  savingsText: {
    fontSize: 14,
    color: "#007AFF",
    textAlign: "center",
  },
  footer: {
    paddingBottom: 40,
  },
  terms: {
    fontSize: 12,
    color: "#8E8E93",
    textAlign: "center",
    marginTop: 16,
  },
});

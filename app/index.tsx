import { useEffect } from "react";
import { View, ActivityIndicator, StyleSheet } from "react-native";
import { useRouter, useRootNavigationState } from "expo-router";
import { useSubscription } from "../src/context/SubscriptionContext";

export default function Index() {
  const router = useRouter();
  const navigationState = useRootNavigationState();
  const { isSubscribed, isLoading } = useSubscription();

  useEffect(() => {
    if (!navigationState?.key || isLoading) return;

    if (isSubscribed) {
      router.replace("/main");
    } else {
      router.replace("/onboarding");
    }
  }, [isSubscribed, isLoading, navigationState?.key]);

  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color="#007AFF" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },
});

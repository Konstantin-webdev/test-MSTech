import { Stack } from "expo-router";
import { SubscriptionProvider } from "../src/context/SubscriptionContext";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <SubscriptionProvider>
        <StatusBar style="auto" />
        <Stack screenOptions={{ headerShown: false }}></Stack>
      </SubscriptionProvider>
    </SafeAreaProvider>
  );
}

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import * as SecureStore from "expo-secure-store";

const SUBSCRIPTION_KEY = "is_subscribed";

interface SubscriptionContextType {
  isSubscribed: boolean;
  isLoading: boolean;
  subscribe: () => Promise<void>;
  checkSubscription: () => Promise<void>;
  resetSubscription: () => Promise<void>;
}

const SubscriptionContext = createContext<SubscriptionContextType | undefined>(
  undefined,
);

export const SubscriptionProvider = ({ children }: { children: ReactNode }) => {
  const [isSubscribed, setIsSubscribed] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const checkSubscription = async () => {
    try {
      const result = await SecureStore.getItemAsync(SUBSCRIPTION_KEY);
      setIsSubscribed(result === "true");
    } catch (error) {
      console.error("Error checking subscription", error);
    } finally {
      setIsLoading(false);
    }
  };

  const subscribe = async () => {
    await new Promise((resolve) => setTimeout(resolve, 1500));
    await SecureStore.setItemAsync(SUBSCRIPTION_KEY, "true");
    setIsSubscribed(true);
  };

  const resetSubscription = async () => {
    await SecureStore.deleteItemAsync(SUBSCRIPTION_KEY);
    setIsSubscribed(false);
  };

  useEffect(() => {
    checkSubscription();
  }, []);

  return (
    <SubscriptionContext.Provider
      value={{
        isSubscribed,
        isLoading,
        subscribe,
        checkSubscription,
        resetSubscription,
      }}
    >
      {children}
    </SubscriptionContext.Provider>
  );
};

export const useSubscription = () => {
  const context = useContext(SubscriptionContext);
  if (context === undefined) {
    throw new Error(
      "useSubscription must be used within a SubscriptionProvider",
    );
  }
  return context;
};

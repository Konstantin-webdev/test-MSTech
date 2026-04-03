import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";

interface SubscriptionCardProps {
  title: string;
  price: string;
  period: string;
  isSelected: boolean;
  onSelect: () => void;
  badge?: string;
}

export const SubscriptionCard: React.FC<SubscriptionCardProps> = ({
  title,
  price,
  period,
  isSelected,
  onSelect,
  badge,
}) => {
  return (
    <TouchableOpacity
      style={[styles.card, isSelected && styles.cardSelected]}
      onPress={onSelect}
      activeOpacity={0.8}
    >
      {badge && (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{badge}</Text>
        </View>
      )}
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.price}>{price}</Text>
      <Text style={styles.period}>{period}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: "#E5E5EA",
    alignItems: "center",
    position: "relative",
    flex: 1,
    marginHorizontal: 8,
  },
  cardSelected: {
    borderColor: "#007AFF",
    backgroundColor: "#F0F8FF",
  },
  badge: {
    position: "absolute",
    top: -10,
    backgroundColor: "#34C759",
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "700",
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 8,
  },
  price: {
    fontSize: 24,
    fontWeight: "700",
    color: "#007AFF",
  },
  period: {
    fontSize: 14,
    color: "#8E8E93",
    marginTop: 4,
  },
});

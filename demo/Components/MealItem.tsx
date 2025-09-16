import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface MealItemProps {
  name: string;
  calories: number;
}

export default function MealItem({ name, calories }: MealItemProps) {
  return (
    <View style={styles.item}>
      <Text style={styles.text}>{name}</Text>
      <Text style={styles.calories}>{calories} cal</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  item: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  text: { fontSize: 16 },
  calories: { fontSize: 16, fontWeight: '600', color: '#2e86de' },
});

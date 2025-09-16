import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import MealItem from '../Components/MealItem';

const meals = [
  { id: '1', name: 'Breakfast - Oats & Banana', calories: 300 },
  { id: '2', name: 'Lunch - Grilled Chicken & Salad', calories: 500 },
  { id: '3', name: 'Snack - Nuts & Yogurt', calories: 200 },
  { id: '4', name: 'Dinner - Veggie Soup & Bread', calories: 400 },
];

export default function DietPlanScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>🥗 Today’s Diet Plan</Text>
      <FlatList
        data={meals}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <MealItem name={item.name} calories={item.calories} />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 15 },
});

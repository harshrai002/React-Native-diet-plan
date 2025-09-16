import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import ArticleItem from '../Components/ArticleItem';

const articles = [
  { id: '1', title: '5 Healthy Breakfast Ideas', description: 'Quick and easy breakfasts to fuel your day.' },
  { id: '2', title: 'Top 10 Superfoods', description: 'Boost your immunity with these nutrient-rich foods.' },
  { id: '3', title: 'Home Workout Tips', description: 'Stay fit without going to the gym.' },
];

export default function ExploreScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>🔍 Explore</Text>
      <FlatList
        data={articles}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ArticleItem title={item.title} description={item.description} />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 15 },
});

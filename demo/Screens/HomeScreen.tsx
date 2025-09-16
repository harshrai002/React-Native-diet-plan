import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Card from '../Components/Cards';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.greeting}>👋 Welcome back, Harsh!</Text>
      <Card title="Calories Today" value="1200 / 2000" />
      <Card title="Water Intake" value="5 / 8 Glasses" />
      <Card title="Steps" value="7,450" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  greeting: { fontSize: 22, fontWeight: 'bold', marginBottom: 20 },
});

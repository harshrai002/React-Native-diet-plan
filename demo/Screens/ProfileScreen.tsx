import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <Image
        source={{ uri: 'https://via.placeholder.com/100' }}
        style={styles.avatar}
      />
      <Text style={styles.name}>Harsh Kumar</Text>
      <Text style={styles.info}>Age: 24</Text>
      <Text style={styles.info}>Height: 175 cm</Text>
      <Text style={styles.info}>Weight: 70 kg</Text>
      <Text style={styles.info}>Goal: Stay Fit 💪</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', padding: 20 },
  avatar: { width: 100, height: 100, borderRadius: 50, marginBottom: 20 },
  name: { fontSize: 22, fontWeight: 'bold' },
  info: { fontSize: 16, marginVertical: 5 },
});
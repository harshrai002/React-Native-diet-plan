import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface ArticleItemProps {
  title: string;
  description: string;
}

export default function ArticleItem({ title, description }: ArticleItemProps) {
  return (
    <View style={styles.article}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.desc}>{description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  article: {
    padding: 15,
    marginVertical: 8,
    backgroundColor: '#f9f9f9',
    borderRadius: 10,
  },
  title: { fontSize: 18, fontWeight: 'bold' },
  desc: { marginTop: 5, color: '#555' },
});
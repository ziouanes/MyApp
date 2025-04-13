import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Link } from 'expo-router';

export default function Home() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome Home</Text>
      <Link href="./profile" style={styles.link}>
        Go to Profile
      </Link>
      <Link href="./settings" style={styles.link}>
        Go to Settings
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 50,
  },
  link: {
    marginVertical: 10,
    fontSize: 20,
    color: '#2e78b7',
  },
});
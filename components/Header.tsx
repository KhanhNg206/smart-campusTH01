import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Header() {
  return (
    <View style={styles.header}>
      <Text style={styles.title}>SmartCampus</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    height: 52,
    backgroundColor: '#1976D2',
    justifyContent: 'center',
    paddingHorizontal: 20,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },

  title: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '700',
  },
});
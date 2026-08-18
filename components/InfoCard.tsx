
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

export default function InfoCard() {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>
        Thông tin sinh viên
      </Text>

      <Text style={styles.info}>
        Email: Khanh.edu.vn
      </Text>

      <Text style={styles.info}>
        Lớp: DHKTPM19A
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#90CAF9',
    backgroundColor: '#EAF4FF',
  },

  title: {
    fontSize: 14,
    fontWeight: '700',
    color: '#37474F',
    marginBottom: 8,
  },

  info: {
    fontSize: 12,
    color: '#607D8B',
    marginBottom: 5,
  },
});


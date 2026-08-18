
import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
} from 'react-native';

export default function StudentProfile() {
  return (
    <View style={styles.container}>
      <Image
        source={{
          uri: 'https://tuanluupiano.com/wp-content/uploads/2026/01/avatar-facebook-mac-dinh-6.jpg',
        }}
        style={styles.avatar}
        resizeMode="cover"
        accessibilityRole="image"
        accessibilityLabel="Ảnh đại diện sinh viên Nguyễn Hà Nhật Khanh"
      />

      <View style={styles.studentInfo}>
        <Text
          style={styles.name}
          numberOfLines={2}
        >
          Nguyễn Hà Nhật Khanh
        </Text>

        <Text style={styles.studentId}>
          Mã SV: 23634741
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },

  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 2,
    borderColor: '#1976D2',
  },

  studentInfo: {
    flex: 1,
    minWidth: 0,
    marginLeft: 12,
  },

  name: {
    fontSize: 16,
    fontWeight: '700',
    color: '#263238',
    marginBottom: 6,
  },

  studentId: {
    fontSize: 12,
    color: '#78909C',
  },
});


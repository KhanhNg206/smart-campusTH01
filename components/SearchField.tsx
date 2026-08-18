
import React from 'react';
import {
  View,
  TextInput,
  StyleSheet,
} from 'react-native';

type Props = {
  value: string;
  onChangeText: (text: string) => void;
};

export default function SearchField({
  value,
  onChangeText,
}: Props) {
  return (
    <View style={styles.container}>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder="Tìm kiếm thông tin..."
        placeholderTextColor="#90A4AE"
        style={styles.input}
        accessibilityLabel="Ô tìm kiếm thông tin"
        accessibilityState={{
          disabled: false,
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    paddingHorizontal: 16,
    marginBottom: 14,
  },

  input: {
    width: '100%',
    height: 48,
    borderWidth: 1,
    borderColor: '#B0BEC5',
    borderRadius: 7,
    paddingHorizontal: 14,
    fontSize: 13,
    backgroundColor: '#F8FAFC',
    color: '#263238',
  },
});

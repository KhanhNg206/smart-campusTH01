import React from 'react';
import {
  Pressable,
  Text,
  StyleSheet,
  View,
} from 'react-native';

type Props = {
  title: string;
  onPress: () => void;
  disabled?: boolean;
};

export default function ActionButton({
  title,
  onPress,
  disabled = false,
}: Props) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      hitSlop={8}
      accessibilityRole="button"
      accessibilityLabel={title}
      accessibilityState={{
        disabled,
      }}
    >
      {({ pressed }) => (
        <View
          style={[
            styles.button,

            pressed && !disabled
              ? styles.buttonPressed
              : null,

            disabled
              ? styles.buttonDisabled
              : null,
          ]}
        >
          <Text
            style={[
              styles.text,
              disabled && styles.textDisabled,
            ]}
          >
            {title}
          </Text>
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 48,
    borderRadius: 8,
    backgroundColor: '#1976D2',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },

  buttonPressed: {
    backgroundColor: '#0D47A1',
    transform: [{ scale: 0.97 }],
  },

  buttonDisabled: {
    backgroundColor: '#CFD8DC',
  },

  text: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },

  textDisabled: {
    color: '#78909C',
  },
});
import { Pressable, Text, StyleSheet } from 'react-native';
import { colors, radius } from '../theme';

export default function AppButton({ title, onPress, variant = 'primary' }) {
  const isOutline = variant === 'outline';

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        isOutline && styles.outline,
        pressed && styles.pressed,
      ]}
    >
      <Text style={[styles.label, isOutline && styles.outlineLabel]}>
        {title}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: colors.primary,
    paddingVertical: 14,
    borderRadius: radius,
    alignItems: 'center',
  },
  outline: {
    backgroundColor: 'transparent',
    borderWidth: 1.5,
    borderColor: colors.primary,
  },
  pressed: {
    opacity: 0.7,
  },
  label: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  outlineLabel: {
    color: colors.primary,
  },
});
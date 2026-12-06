import { View, Text, StyleSheet } from 'react-native';
import { colors, radius } from '../theme';

export default function StatBox({ label, value, unit }) {
  return (
    <View style={styles.box}>
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.unit}>{unit}</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    flex: 1,
    backgroundColor: colors.card,
    borderRadius: radius,
    borderWidth: 1,
    borderColor: colors.border,
    paddingVertical: 14,
    paddingHorizontal: 8,
    alignItems: 'center',
  },
  value: {
    fontSize: 22,
    fontWeight: 'bold',
    color: colors.primary,
  },
  unit: {
    fontSize: 12,
    color: colors.muted,
    marginBottom: 6,
  },
  label: {
    fontSize: 12,
    color: colors.text,
    textAlign: 'center',
  },
});
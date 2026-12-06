import { View, Text, StyleSheet } from 'react-native';
import { colors, radius, spacing } from '../theme';

function ResultRow({ label, value, highlight }) {
  return (
    <View style={styles.row}>
      <Text style={styles.rowLabel}>{label}</Text>
      <Text style={[styles.rowValue, highlight && styles.rowValueHighlight]}>
        {value}
      </Text>
    </View>
  );
}

export default function ResultCard({ litres, distance, kmPerLitre }) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>Fill-up saved</Text>
      <ResultRow label="Litres bought" value={`${litres} L`} />
      <ResultRow label="Distance since last fill-up" value={`${distance} km`} />
      <ResultRow label="Mileage" value={`${kmPerLitre} km/litre`} highlight />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: radius,
    borderWidth: 1.5,
    borderColor: colors.primary,
    padding: spacing.medium,
    marginTop: spacing.large,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.primary,
    marginBottom: spacing.small,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  rowLabel: {
    fontSize: 14,
    color: colors.muted,
    flex: 1,
  },
  rowValue: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
  },
  rowValueHighlight: {
    fontSize: 20,
    color: colors.primary,
  },
});
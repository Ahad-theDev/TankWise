import { View, Text, Pressable, StyleSheet } from 'react-native';
import { colors, radius, spacing } from '../theme';

export default function FillUpItem({ item, onDelete }) {
  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <Text style={styles.date}>{item.date}</Text>
        <Text style={styles.mileage}>{item.kmPerLitre} km/litre</Text>
      </View>

      <View style={styles.bottomRow}>
        <View>
          <Text style={styles.detail}>Meter: {item.meter} km</Text>
          <Text style={styles.detail}>Paid: Rs {item.amount}</Text>
        </View>

        <Pressable
          onPress={() => onDelete(item.id)}
          style={({ pressed }) => [styles.deleteButton, pressed && styles.pressed]}
        >
          <Text style={styles.deleteText}>Delete</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: radius,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.medium,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.small,
  },
  date: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
  },
  mileage: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.primary,
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  detail: {
    fontSize: 14,
    color: colors.muted,
    marginTop: 2,
  },
  deleteButton: {
    borderWidth: 1.5,
    borderColor: colors.danger,
    borderRadius: radius,
    paddingVertical: 6,
    paddingHorizontal: 14,
  },
  pressed: {
    opacity: 0.6,
  },
  deleteText: {
    color: colors.danger,
    fontWeight: '600',
    fontSize: 14,
  },
});
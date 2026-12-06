import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../theme';

const statusColors = {
  'OK': colors.ok,
  'Due soon': colors.warning,
  'Overdue': colors.danger,
};

export default function StatusBadge({ status }) {
  return (
    <View style={[styles.badge, { backgroundColor: statusColors[status] }]}>
      <Text style={styles.text}>{status}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 999,
    alignSelf: 'flex-start',
  },
  text: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '600',
  },
});
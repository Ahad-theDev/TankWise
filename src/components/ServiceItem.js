import { View, Text, StyleSheet } from 'react-native';
import AppButton from './AppButton';
import StatusBadge from './StatusBadge';
import { colors, radius, spacing } from '../theme';

export default function ServiceItem({ task, onDone }) {
  return (
    <View style={styles.card}>
      <View style={styles.info}>
        <Text style={styles.name}>{task.name}</Text>
        <Text style={styles.detail}>{task.detail}</Text>
        <StatusBadge status={task.status} />
      </View>

      <View style={styles.buttonWrapper}>
        <AppButton
          title="Done"
          variant="outline"
          onPress={() => onDone(task.id)}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.card,
    borderRadius: radius,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.medium,
  },
  info: {
    flex: 1,
    gap: 4,
  },
  name: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
  },
  detail: {
    fontSize: 13,
    color: colors.muted,
    marginBottom: 4,
  },
  buttonWrapper: {
    width: 90,
    marginLeft: spacing.medium,
  },
});
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { colors, radius, spacing } from '../theme';

export default function ChoiceToggle({ label, options, selected, onSelect }) {
  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.row}>
        {options.map((option) => {
          const isSelected = option === selected;
          return (
            <Pressable
              key={option}
              onPress={() => onSelect(option)}
              style={[styles.choice, isSelected && styles.choiceSelected]}
            >
              <Text style={[styles.choiceText, isSelected && styles.choiceTextSelected]}>
                {option}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: spacing.medium,
  },
  label: {
    fontSize: 14,
    color: colors.muted,
    marginBottom: 6,
  },
  row: {
    flexDirection: 'row',
    gap: spacing.small + 4,
  },
  choice: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: radius,
    borderWidth: 1.5,
    borderColor: colors.border,
    backgroundColor: colors.card,
  },
  choiceSelected: {
    borderColor: colors.primary,
    backgroundColor: colors.primary,
  },
  choiceText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
  },
  choiceTextSelected: {
    color: '#ffffff',
  },
});
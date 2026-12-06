import { View, Text, StyleSheet } from 'react-native';
import { colors, spacing } from '../theme';

export default function Placeholder({ name, children }) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{name} screen (coming next)</Text>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: spacing.large,
  },
  text: {
    textAlign: 'center',
    color: colors.muted,
    fontSize: 16,
    marginBottom: spacing.large,
  },
});
import { useState } from 'react';
import { FlatList, Text, StyleSheet } from 'react-native';
import FillUpItem from '../src/components/FillUpItem';
import { colors, spacing } from '../src/theme';

// Sample data for the static version. Later this comes from Firebase.
const sampleFillUps = [
  { id: '1', date: '1 Dec 2026', meter: 15540, amount: 2000, kmPerLitre: '45.2' },
  { id: '2', date: '24 Nov 2026', meter: 15200, amount: 1800, kmPerLitre: '41.8' },
  { id: '3', date: '16 Nov 2026', meter: 14880, amount: 2200, kmPerLitre: '43.0' },
  { id: '4', date: '8 Nov 2026', meter: 14510, amount: 1500, kmPerLitre: '40.5' },
];

export default function HistoryScreen() {
  const [fillUps, setFillUps] = useState(sampleFillUps);

  function handleDelete(id) {
    setFillUps(fillUps.filter((item) => item.id !== id));
  }

  return (
    <FlatList
      data={fillUps}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <FillUpItem item={item} onDelete={handleDelete} />
      )}
      contentContainerStyle={styles.list}
      ListEmptyComponent={
        <Text style={styles.empty}>No fill-ups yet, add your first one</Text>
      }
    />
  );
}

const styles = StyleSheet.create({
  list: {
    padding: spacing.large,
    gap: spacing.medium,
    flexGrow: 1,
  },
  empty: {
    textAlign: 'center',
    color: colors.muted,
    fontSize: 16,
    marginTop: spacing.large * 2,
  },
});
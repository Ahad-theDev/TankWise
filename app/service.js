import { useState } from 'react';
import { FlatList, StyleSheet } from 'react-native';
import ServiceItem from '../src/components/ServiceItem';
import { spacing } from '../src/theme';

// Sample data for the static version. Later this comes from Firebase.
const sampleTasks = [
  { id: '1', name: 'Oil change', status: 'Due soon', detail: 'Last done 2,700 km ago' },
  { id: '2', name: 'Tune-up', status: 'OK', detail: 'Last done 800 km ago' },
  { id: '3', name: 'Air filter', status: 'Overdue', detail: 'Last done 6,200 km ago' },
  { id: '4', name: 'Cleaning', status: 'OK', detail: 'Last done 12 days ago' },
];

export default function ServiceScreen() {
  const [tasks, setTasks] = useState(sampleTasks);

  function handleDone(id) {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, status: 'OK', detail: 'Done just now' }
          : task
      )
    );
  }

  return (
    <FlatList
      data={tasks}
      keyExtractor={(task) => task.id}
      renderItem={({ item }) => (
        <ServiceItem task={item} onDone={handleDone} />
      )}
      contentContainerStyle={styles.list}
    />
  );
}

const styles = StyleSheet.create({
  list: {
    padding: spacing.large,
    gap: spacing.medium,
  },
});
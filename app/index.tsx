import { router } from 'expo-router';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import TaskRow from '../src/components/TaskRow';
import { useTasks } from '../src/context/TasksContext';

export default function TaskListScreen() {
  const { tasks, deleteTask, toggleDone } = useTasks();
  const openCount = tasks.filter((t) => !t.done).length;

  return (
    <View style={styles.container}>
      <Text style={styles.hint}>
        Swipe a task left to delete it. Long-press to mark it done. Open: {openCount}
      </Text>

      <FlatList
        data={tasks}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <TaskRow
            task={item}
            onPress={() => router.push(`/tasks/${item.id}`)}
            onToggleDone={() => toggleDone(item.id)}
            onDelete={() => deleteTask(item.id)}
          />
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>No tasks yet. Tap “+ New task” to add one.</Text>
        }
        contentContainerStyle={styles.list}
      />

      <Pressable
        onPress={() => router.push('/tasks/new')}
        style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
      >
        <Text style={styles.buttonText}>+ New task</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f0fdfa',
  },
  hint: {
    fontSize: 14,
    color: '#134e4a',
    marginBottom: 12,
  },
  list: {
    flexGrow: 1,
  },
  empty: {
    fontSize: 16,
    color: '#4b6b68',
    textAlign: 'center',
    marginTop: 32,
  },
  button: {
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    backgroundColor: '#0f766e',
    marginTop: 8,
  },
  buttonPressed: {
    backgroundColor: '#115e59',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
});
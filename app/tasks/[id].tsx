import { useState } from 'react';
import { Link, Stack, router, useLocalSearchParams } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useTasks } from '../../src/context/TasksContext';
import type { Task } from '../../src/data/tasks';

function goBackToList() {
  if (router.canGoBack()) {
    router.back();
  } else {
    router.replace('/');
  }
}

export default function TaskScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { tasks, deleteTask, toggleDone } = useTasks();
  const [deletedTask, setDeletedTask] = useState<Task | null>(null);

  const found = tasks.find((t) => t.id === Number(id));
  const task = found ?? deletedTask;

  if (!task) {
    return (
      <View style={styles.center}>
        <Stack.Screen options={{ title: 'Task not found' }} />
        <Text style={styles.notFoundTitle}>Task not found</Text>
        <Text style={styles.notes}>No task with id {id}.</Text>
        <Link href="/" style={styles.link}>
          Back to my tasks
        </Link>
      </View>
    );
  }

  function handleDelete(taskToDelete: Task) {
    setDeletedTask(taskToDelete);
    deleteTask(taskToDelete.id);
    goBackToList();
  }

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: task.title }} />

      <Text style={styles.title}>{task.title}</Text>
      <Text style={styles.meta}>
        Priority: {task.priority} · {task.done ? 'Done' : 'Open'}
      </Text>
      <Text style={styles.notes}>{task.notes === '' ? 'No notes.' : task.notes}</Text>

      <Pressable
        onPress={() => toggleDone(task.id)}
        style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
      >
        <Text style={styles.buttonText}>{task.done ? 'Mark as open' : 'Mark as done'}</Text>
      </Pressable>

      <Pressable
        onPress={() => handleDelete(task)}
        style={({ pressed }) => [styles.deleteButton, pressed && styles.deletePressed]}
      >
        <Text style={styles.buttonText}>Delete task</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#f0fdfa',
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    backgroundColor: '#f0fdfa',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#134e4a',
  },
  meta: {
    fontSize: 16,
    color: '#4b6b68',
    marginTop: 8,
  },
  notes: {
    fontSize: 16,
    color: '#134e4a',
    marginTop: 16,
    lineHeight: 22,
  },
  notFoundTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#134e4a',
  },
  link: {
    marginTop: 16,
    fontSize: 18,
    color: '#0f766e',
    paddingVertical: 12,
  },
  button: {
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    backgroundColor: '#0f766e',
    marginTop: 32,
  },
  buttonPressed: {
    backgroundColor: '#115e59',
  },
  deleteButton: {
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    backgroundColor: '#dc2626',
    marginTop: 12,
  },
  deletePressed: {
    backgroundColor: '#991b1b',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
});
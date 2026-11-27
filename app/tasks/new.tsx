import { useRef, useState } from 'react';
import { router } from 'expo-router';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import type { TextInputInstance } from 'react-native';
import { useTasks } from '../../src/context/TasksContext';
import type { Priority } from '../../src/data/tasks';

const priorities: Priority[] = ['low', 'medium', 'high'];

function goBackToList() {
  if (router.canGoBack()) {
    router.back();
  } else {
    router.replace('/');
  }
}

export default function NewTaskScreen() {
  const { addTask } = useTasks();
  const [title, setTitle] = useState('');
  const [notes, setNotes] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');
  const [error, setError] = useState('');
  const notesInput = useRef<TextInputInstance>(null);

  function handleSave() {
    const cleanTitle = title.trim();
    if (cleanTitle === '') {
      setError('Please enter a title. A task cannot be empty.');
      return;
    }
    addTask({ title: cleanTitle, notes: notes.trim(), priority });
    goBackToList();
  }

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <Text style={styles.label}>Title</Text>
        <TextInput
          value={title}
          onChangeText={(text) => {
            setTitle(text);
            setError('');
          }}
          placeholder="What do you need to do?"
          style={[styles.input, error !== '' && styles.inputError]}
          autoFocus
          returnKeyType="next"
          onSubmitEditing={() => notesInput.current?.focus()}
          submitBehavior="submit"
        />
        {error !== '' && <Text style={styles.error}>{error}</Text>}

        <Text style={styles.label}>Notes (optional)</Text>
        <TextInput
          ref={notesInput}
          value={notes}
          onChangeText={setNotes}
          placeholder="Any details"
          style={styles.input}
          returnKeyType="done"
          onSubmitEditing={handleSave}
        />

        <Text style={styles.label}>Priority</Text>
        <View style={styles.chips}>
          {priorities.map((p) => (
            <Pressable
              key={p}
              onPress={() => setPriority(p)}
              style={({ pressed }) => [
                styles.chip,
                priority === p && styles.chipSelected,
                pressed && styles.chipPressed,
              ]}
            >
              <Text style={[styles.chipText, priority === p && styles.chipTextSelected]}>{p}</Text>
            </Pressable>
          ))}
        </View>

        <Pressable
          onPress={handleSave}
          style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
        >
          <Text style={styles.buttonText}>Save task</Text>
        </Pressable>

        <Pressable
          onPress={goBackToList}
          style={({ pressed }) => [styles.cancel, pressed && styles.cancelPressed]}
        >
          <Text style={styles.cancelText}>Cancel</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: '#f0fdfa',
  },
  container: {
    padding: 24,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#134e4a',
    marginTop: 16,
    marginBottom: 6,
  },
  input: {
    minHeight: 48,
    borderWidth: 1,
    borderColor: '#99e6d8',
    borderRadius: 12,
    paddingHorizontal: 12,
    fontSize: 16,
    backgroundColor: '#fff',
  },
  inputError: {
    borderColor: '#dc2626',
  },
  error: {
    color: '#dc2626',
    fontSize: 14,
    marginTop: 6,
  },
  chips: {
    flexDirection: 'row',
    gap: 8,
  },
  chip: {
    minHeight: 44,
    paddingHorizontal: 16,
    justifyContent: 'center',
    borderRadius: 22,
    borderWidth: 1,
    borderColor: '#99e6d8',
    backgroundColor: '#fff',
  },
  chipSelected: {
    backgroundColor: '#0f766e',
    borderColor: '#0f766e',
  },
  chipPressed: {
    opacity: 0.7,
  },
  chipText: {
    fontSize: 16,
    color: '#134e4a',
  },
  chipTextSelected: {
    color: '#fff',
    fontWeight: '600',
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
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  cancel: {
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
  cancelPressed: {
    opacity: 0.5,
  },
  cancelText: {
    color: '#0f766e',
    fontSize: 16,
  },
});
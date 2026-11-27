import { Stack } from 'expo-router';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { TasksProvider } from '../src/context/TasksContext';

export const unstable_settings = {
  initialRouteName: 'index',
};

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <TasksProvider>
        <Stack
          screenOptions={{
            headerTintColor: '#0f766e',
            headerStyle: { backgroundColor: '#f0fdfa' },
          }}
        >
          <Stack.Screen name="index" options={{ title: 'My Tasks' }} />
          <Stack.Screen
            name="tasks/new"
            options={{ title: 'New task', presentation: 'modal', animation: 'slide_from_bottom' }}
          />
          <Stack.Screen name="tasks/[id]" options={{ title: 'Task' }} />
        </Stack>
      </TasksProvider>
    </GestureHandlerRootView>
  );
}
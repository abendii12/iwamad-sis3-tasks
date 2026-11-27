import { Link, Stack } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

export default function NotFoundScreen() {
  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: 'Not found' }} />
      <Text style={styles.title}>Page not found</Text>
      <Text style={styles.text}>This page does not exist in My Tasks.</Text>
      <Link href="/" style={styles.link}>
        Back to my tasks
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    backgroundColor: '#f0fdfa',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#134e4a',
  },
  text: {
    fontSize: 16,
    color: '#4b6b68',
    marginTop: 8,
  },
  link: {
    marginTop: 16,
    fontSize: 18,
    color: '#0f766e',
    paddingVertical: 12,
  },
});
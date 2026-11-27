import { Pressable, StyleSheet, Text, View } from 'react-native';
import Swipeable from 'react-native-gesture-handler/ReanimatedSwipeable';
import Animated, { FadeIn, FadeOut, LinearTransition, ZoomIn } from 'react-native-reanimated';
import type { Task } from '../data/tasks';

type TaskRowProps = {
  task: Task;
  onPress: () => void;
  onToggleDone: () => void;
  onDelete: () => void;
};

export default function TaskRow({ task, onPress, onToggleDone, onDelete }: TaskRowProps) {
  return (
    <Animated.View
      entering={FadeIn}
      exiting={FadeOut}
      layout={LinearTransition}
      style={styles.wrapper}
    >
      <Swipeable
        friction={2}
        rightThreshold={60}
        containerStyle={styles.swipe}
        renderRightActions={() => (
          <Pressable
            onPress={onDelete}
            style={({ pressed }) => [styles.action, pressed && styles.actionPressed]}
          >
            <Text style={styles.actionText}>Delete</Text>
          </Pressable>
        )}
      >
        <Pressable
          onPress={onPress}
          onLongPress={onToggleDone}
          style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
        >
          <View style={styles.row}>
            <Text style={[styles.title, task.done && styles.titleDone]}>{task.title}</Text>
            {task.done && (
              <Animated.Text entering={ZoomIn} style={styles.doneBadge}>
                ✓ Done
              </Animated.Text>
            )}
          </View>
          <Text style={styles.meta}>Priority: {task.priority}</Text>
        </Pressable>
      </Swipeable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 12,
  },
  swipe: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  card: {
    minHeight: 44,
    justifyContent: 'center',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#99e6d8',
    backgroundColor: '#fff',
  },
  cardPressed: {
    backgroundColor: '#ccfbf1',
    borderColor: '#0f766e',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  title: {
    flex: 1,
    fontSize: 18,
    fontWeight: '600',
    color: '#134e4a',
  },
  titleDone: {
    color: '#4b6b68',
    textDecorationLine: 'line-through',
  },
  doneBadge: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0f766e',
  },
  meta: {
    fontSize: 14,
    color: '#4b6b68',
    marginTop: 4,
  },
  action: {
    minHeight: 44,
    width: 96,
    marginLeft: 8,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#dc2626',
  },
  actionPressed: {
    backgroundColor: '#991b1b',
  },
  actionText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
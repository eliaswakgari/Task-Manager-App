import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Task } from '../types/Task';
import Icon from 'react-native-vector-icons/MaterialIcons';

type Props = {
  task: Task;
  onPress: () => void;
  onToggle: () => void;
};

export default function TaskCard({ task, onPress, onToggle }: Props) {
  // Determine priority color
  const priorityColor =
    task.priority === 'high'
      ? '#f44336'
      : task.priority === 'medium'
      ? '#ff9800'
      : '#4caf50';

  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <View style={styles.row}>
        <Text
          style={[
            styles.title,
            { textDecorationLine: task.completed ? 'line-through' : 'none', color: task.completed ? '#999' : '#333' },
          ]}
        >
          {task.title}
        </Text>

        <TouchableOpacity style={styles.checkbox} onPress={onToggle}>
          {task.completed && <Icon name="check" size={20} color="#fff" />}
        </TouchableOpacity>
      </View>

      {task.description ? <Text style={styles.description}>{task.description}</Text> : null}

      <View style={styles.bottomRow}>
        {task.dueDate && (
          <Text style={styles.dueDate}>Due: {new Date(task.dueDate).toLocaleDateString()}</Text>
        )}

        <View style={[styles.priorityBadge, { backgroundColor: priorityColor }]}>
          <Text style={styles.priorityText}>{task.priority.toUpperCase()}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 16,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    flex: 1,
  },
  description: {
    color: '#555',
    marginTop: 6,
    fontSize: 14,
  },
  checkbox: {
    width: 28,
    height: 28,
    borderRadius: 8,
    backgroundColor: '#4CAF50',
    justifyContent: 'center',
    alignItems: 'center',
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
  },
  dueDate: {
    fontSize: 12,
    color: '#999',
  },
  priorityBadge: {
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  priorityText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '700',
  },
});

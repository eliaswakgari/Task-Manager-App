import React from 'react';
import { View, Text, Button, StyleSheet, Alert } from 'react-native';
import { useTasks } from '../hooks/useTasks';
import { useRoute, useNavigation } from '@react-navigation/native';

export default function TaskDetailsScreen() {
  const { tasks, updateTask, removeTask } = useTasks();
  const route = useRoute();
  const navigation = useNavigation();
  const { id } = (route.params as { id: string }) || {};
  const task = tasks.find(t => t.id === id);
  if (!task) return <Text>Task not found</Text>;

  const deleteTask = () => {
    Alert.alert('Delete Task', 'Are you sure?', [
      { text: 'Cancel' },
      {
        text: 'Delete',
        onPress: () => {
          removeTask(task.id);
          navigation.goBack();
        },
        style: 'destructive',
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{task.title}</Text>
      {task.description ? <Text>{task.description}</Text> : null}
      <Text>Priority: {task.priority}</Text>
      {task.dueDate && <Text>Due: {task.dueDate.split('T')[0]}</Text>}
      <Text>Status: {task.completed ? 'Completed ✅' : 'Pending ⏳'}</Text>

      <View style={{ marginTop: 20 }}>
        <Button title={task.completed ? 'Mark Incomplete' : 'Mark Complete'} onPress={() => updateTask(task.id, { completed: !task.completed })} />
      </View>
      <View style={{ marginTop: 10 }}>
        <Button title="Delete Task" color="#F44336" onPress={deleteTask} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 10 },
});

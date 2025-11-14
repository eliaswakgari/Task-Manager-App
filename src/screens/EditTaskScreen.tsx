import React, { useState, useEffect } from 'react';
import { View, TextInput, Text, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useTasks } from '../context/TasksContext';
import { Priority, Task } from '../types/Task';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../navigation/AppNavigator';

type EditTaskRouteProp = RouteProp<RootStackParamList, 'EditTask'>;

export default function EditTaskScreen() {
  const { updateTask } = useTasks();
  const navigation = useNavigation();
  const route = useRoute<EditTaskRouteProp>();
  const task = route.params.task;

  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description || '');
  const [priority, setPriority] = useState<Priority>(task.priority);
  const [dueDate, setDueDate] = useState<Date>(task.dueDate ? new Date(task.dueDate) : new Date());
  const [showDate, setShowDate] = useState(false);

  const saveTask = () => {
    if (!title.trim()) return alert('Title is required');

    updateTask(task.id, { title, description, priority, dueDate: dueDate.toISOString() });
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Title</Text>
      <TextInput value={title} onChangeText={setTitle} style={styles.input} />

      <Text style={styles.label}>Description</Text>
      <TextInput value={description} onChangeText={setDescription} style={[styles.input, { height: 80 }]} multiline />

      <Text style={styles.label}>Priority</Text>
      <View style={styles.pickerContainer}>
        <TouchableOpacity onPress={() => setPriority('low')}><Text>Low</Text></TouchableOpacity>
        <TouchableOpacity onPress={() => setPriority('medium')}><Text>Medium</Text></TouchableOpacity>
        <TouchableOpacity onPress={() => setPriority('high')}><Text>High</Text></TouchableOpacity>
      </View>

      <Text style={styles.label}>Due Date</Text>
      {Platform.OS === 'ios' || showDate ? (
        <DateTimePicker value={dueDate} mode="date" display="default" onChange={(_, d) => d && setDueDate(d)} />
      ) : (
        <TouchableOpacity onPress={() => setShowDate(true)}><Text>{dueDate.toDateString()}</Text></TouchableOpacity>
      )}

      <TouchableOpacity style={styles.saveBtn} onPress={saveTask}>
        <Text style={styles.saveText}>Save Changes</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f3f4f6' },
  label: { fontSize: 16, marginTop: 12, marginBottom: 6 },
  input: { backgroundColor: '#fff', padding: 12, borderRadius: 12 },
  pickerContainer: { flexDirection: 'row', marginBottom: 16, justifyContent: 'space-around' },
  saveBtn: { backgroundColor: '#1976D2', padding: 16, borderRadius: 16, marginTop: 20, alignItems: 'center' },
  saveText: { color: '#fff', fontWeight: '700', fontSize: 16 },
});

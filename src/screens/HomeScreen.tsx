import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Modal,
} from 'react-native';
import { useNavigation, NavigationProp } from '@react-navigation/native';
import { RootStackParamList } from '../navigation/AppNavigator';
import { useTasks } from '../context/TasksContext';
import { MaterialIcons } from '@expo/vector-icons';
import * as Progress from 'react-native-progress';

export default function HomeScreen() {
  const { tasks, updateTask, removeTask } = useTasks();
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();

  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'all' | 'low' | 'medium' | 'high'>('all');
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);

  // Filter & search logic
  const filteredTasks = useMemo(() => {
    return tasks.filter(task => {
      const matchSearch =
        task.title.toLowerCase().includes(search.toLowerCase()) ||
        (task.description?.toLowerCase().includes(search.toLowerCase()) ?? false);
      const matchPriority = filter === 'all' ? true : task.priority === filter;
      return matchSearch && matchPriority;
    });
  }, [tasks, search, filter]);

  // Completion rate
  const completionRate = tasks.length === 0
    ? 0
    : tasks.filter(t => t.completed).length / tasks.length;

  // Delete confirmation
  const confirmDelete = (id: string) => {
    setSelectedTaskId(id);
    setModalVisible(true);
  };

  const handleDelete = () => {
    if (selectedTaskId) removeTask(selectedTaskId);
    setModalVisible(false);
    setSelectedTaskId(null);
  };

  // Render each task
  const renderTask = ({ item }: any) => (
    <View
      style={[
        styles.taskCard,
        item.completed && { backgroundColor: '#d4edda' },
      ]}
    >
      <View style={{ flex: 1 }}>
        <Text style={[styles.taskTitle, item.completed && { textDecorationLine: 'line-through' }]}>
          {item.title}
        </Text>
        <Text style={styles.taskDescription}>{item.description ?? 'No description'}</Text>
        <Text style={styles.taskPriority}>Priority: {item.priority.toUpperCase()}</Text>
        <Text style={styles.taskDate}>
          Due: {item.dueDate ? new Date(item.dueDate).toDateString() : 'N/A'}
        </Text>
      </View>

      <View style={styles.iconContainer}>
        {/* Toggle completion */}
        <TouchableOpacity onPress={() => updateTask(item.id, { completed: !item.completed })}>
          <MaterialIcons
            name={item.completed ? 'check-circle' : 'radio-button-unchecked'}
            size={26}
            color={item.completed ? '#4CAF50' : '#555'}
          />
        </TouchableOpacity>

        {/* Delete */}
        <TouchableOpacity onPress={() => confirmDelete(item.id)} style={{ marginTop: 10 }}>
          <MaterialIcons name="delete" size={24} color="#E53935" />
        </TouchableOpacity>

        {/* Edit */}
        <TouchableOpacity
          onPress={() => navigation.navigate('EditTask', { task: item })}
          style={{ marginTop: 10 }}
        >
          <MaterialIcons name="edit" size={24} color="#1976D2" />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>My Tasks</Text>

      {/* Search */}
      <TextInput
        placeholder="Search by title or description..."
        value={search}
        onChangeText={setSearch}
        style={styles.searchInput}
      />

      {/* Filter buttons */}
      <View style={styles.filterContainer}>
        {['all', 'low', 'medium', 'high'].map(level => (
          <TouchableOpacity
            key={level}
            style={[styles.filterBtn, filter === level && styles.activeFilter]}
            onPress={() => setFilter(level as any)}
          >
            <Text style={[styles.filterText, filter === level && { color: '#fff' }]}>
              {level.toUpperCase()}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Completion progress */}
      <View style={styles.progressContainer}>
        <Text style={styles.progressText}>Progress: {(completionRate * 100).toFixed(0)}%</Text>
        <Progress.Bar
          progress={completionRate}
          width={null}
          color="#4CAF50"
          borderRadius={8}
          height={10}
          unfilledColor="#e0e0e0"
        />
      </View>

      {/* Task list */}
      <FlatList
        data={filteredTasks}
        keyExtractor={item => item.id}
        renderItem={renderTask}
        ListEmptyComponent={<Text style={styles.emptyText}>No tasks found 😴</Text>}
      />

      {/* Add task button */}
      <TouchableOpacity
        style={styles.addButton}
        onPress={() => navigation.navigate('AddTask')}
      >
        <MaterialIcons name="add" size={28} color="#fff" />
      </TouchableOpacity>

      {/* Delete modal */}
      <Modal
        visible={modalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalBackground}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>Confirm Delete</Text>
            <Text style={styles.modalMessage}>
              Are you sure you want to delete this task? This action cannot be undone.
            </Text>
            <View style={styles.modalBtns}>
              <TouchableOpacity style={[styles.modalBtn, { backgroundColor: '#E53935' }]} onPress={handleDelete}>
                <Text style={styles.modalBtnText}>Delete</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.modalBtn, { backgroundColor: '#AAA' }]} onPress={() => setModalVisible(false)}>
                <Text style={styles.modalBtnText}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f3f4f6', padding: 16 },
  header: { fontSize: 28, fontWeight: 'bold', color: '#1563d8', marginBottom: 12,alignItems: 'center', textAlign: 'center' },
  searchInput: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    shadowColor: '#252323',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 2,
    marginBottom: 12,
  },
  filterContainer: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 },
  filterBtn: { flex: 1, padding: 8, backgroundColor: '#fff', borderRadius: 8, marginHorizontal: 4, alignItems: 'center' },
  activeFilter: { backgroundColor: '#4CAF50' },
  filterText: { fontWeight: '600', color: '#333' },
  progressContainer: { marginBottom: 16 },
  progressText: { fontSize: 14, marginBottom: 4, color: '#444' },
  taskCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 14,
    flexDirection: 'row',
    marginBottom: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 2,
  },
  taskTitle: { fontSize: 18, fontWeight: 'bold', color: '#222' },
  taskDescription: { color: '#666', fontSize: 14, marginTop: 2 },
  taskPriority: { color: '#4CAF50', marginTop: 4, fontWeight: '600' },
  taskDate: { color: '#999', fontSize: 13, marginTop: 2 },
  iconContainer: { marginLeft: 10, alignItems: 'center' },
  emptyText: { textAlign: 'center', color: '#888', marginTop: 30, fontSize: 16 },
  addButton: {
    position: 'absolute',
    bottom: 85,
    right: 15,
    backgroundColor: '#4CAF50',
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 5,
  },
  modalBackground: { flex: 1, backgroundColor: 'rgba(0,0,0,0.35)', justifyContent: 'center', alignItems: 'center' },
  modalContainer: { width: '85%', backgroundColor: '#fff', borderRadius: 12, padding: 20, alignItems: 'center' },
  modalTitle: { fontSize: 20, fontWeight: 'bold', marginBottom: 10 },
  modalMessage: { fontSize: 16, color: '#555', textAlign: 'center', marginBottom: 20 },
  modalBtns: { flexDirection: 'row', justifyContent: 'space-between', width: '100%' },
  modalBtn: { flex: 1, padding: 12, marginHorizontal: 5, borderRadius: 8, alignItems: 'center' },
  modalBtnText: { color: '#fff', fontWeight: '700' },
});

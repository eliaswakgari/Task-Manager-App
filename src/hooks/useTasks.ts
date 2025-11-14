import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Task } from '../types/Task';
import { v4 as uuidv4 } from 'uuid';

const STORAGE_KEY = 'taskflow_tasks_v1';

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);

  // Load tasks
  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw) setTasks(JSON.parse(raw));
      } catch (e) {
        console.error('Failed to load tasks:', e);
      }
    })();
  }, []);

  // Save tasks whenever changed
  useEffect(() => {
    (async () => {
      try {
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
      } catch (e) {
        console.error('Failed to save tasks:', e);
      }
    })();
  }, [tasks]);

  const addTask = (payload: Omit<Task, 'id' | 'createdAt' | 'completed'>) => {
    const t: Task = {
      id: uuidv4(),
      title: payload.title,
      description: payload.description,
      dueDate: payload.dueDate, // always defined
      priority: payload.priority,
      completed: false,
      createdAt: new Date().toISOString(),
    };
    // Update state immediately
    setTasks(prev => [t, ...prev]);
  };

  const updateTask = (id: string, patch: Partial<Task>) => {
    setTasks(prev => prev.map(t => (t.id === id ? { ...t, ...patch } : t)));
  };

  const removeTask = (id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  return { tasks, addTask, updateTask, removeTask };
}

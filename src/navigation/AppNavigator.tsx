import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import BottomTabs from './BottomTabs';
import TaskDetailsScreen from '../screens/TaskDetailsScreen';
import AddTaskScreen from '../screens/AddTaskScreen';
import { Task } from '../types/Task';
import EditTaskScreen from '../screens/EditTaskScreen';
export type RootStackParamList = {
  Tabs: undefined;
  TaskDetails: { id: string };
  AddTask: undefined;
  EditTask: { task: Task };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigator = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="Tabs" component={BottomTabs} />
    <Stack.Screen name="TaskDetails" component={TaskDetailsScreen} />
    <Stack.Screen name="AddTask" component={AddTaskScreen} />
<Stack.Screen name="EditTask" component={EditTaskScreen} />
  </Stack.Navigator>
);

export default AppNavigator;

import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import DarkModeToggle from '../components/DarkModeToggle';
import { useTheme } from '../context/ThemeContext';

export default function SettingsScreen() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: isDark ? '#121212' : '#f3f4f6' }]}
    >
      <Text style={[styles.header, { color: isDark ? '#fff' : '#222' }]}>
        Settings
      </Text>

      {/* Appearance Section */}
      <View style={[styles.card, { backgroundColor: isDark ? '#1f1f1f' : '#fff' }]}>
        <Text style={[styles.cardTitle, { color: isDark ? '#fff' : '#333' }]}>
          Appearance
        </Text>
        <DarkModeToggle />
      </View>

      {/* About / Developer Info Section */}
      <View style={[styles.card, { backgroundColor: isDark ? '#1f1f1f' : '#fff' }]}>
        <Text style={[styles.cardTitle, { color: isDark ? '#fff' : '#333' }]}>
          About This App
        </Text>
        <Text style={[styles.infoText, { color: isDark ? '#ccc' : '#555' }]}>
          TaskFlow is a professional task manager app built using React Native and Expo.
        </Text>
        <Text style={[styles.infoText, { color: isDark ? '#ccc' : '#555' }]}>
          It demonstrates clean UI, dark mode support, and modern mobile app practices.
        </Text>

        <Text style={[styles.cardTitle, { color: isDark ? '#fff' : '#333', marginTop: 12 }]}>
          Developer Info
        </Text>
        <Text style={[styles.infoText, { color: isDark ? '#ccc' : '#555' }]}>
          Name: Elias Wakgari
        </Text>
        <Text style={[styles.infoText, { color: isDark ? '#ccc' : '#555' }]}>
          Role: Software Engineer | MERN & React Native Developer
        </Text>
        <Text style={[styles.infoText, { color: isDark ? '#ccc' : '#555' }]}>
          Reason: Built this app as a portfolio project to showcase professional mobile development skills.
        </Text>

        <Text style={[styles.infoText, { color: isDark ? '#ccc' : '#555', marginTop: 10 }]}>
          Version: 1.0
        </Text>
        <Text style={[styles.infoText, { color: isDark ? '#ccc' : '#555' }]}>
          © 2025 Elias Wakgari
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  header: { fontSize: 28, fontWeight: 'bold', marginBottom: 20 },
  card: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 3,
  },
  cardTitle: { fontSize: 18, fontWeight: '700', marginBottom: 12 },
  infoText: { fontSize: 14, marginBottom: 4 },
});

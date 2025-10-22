import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        {/* Top: logo + school name */}
        <View style={styles.header}>
          <Image source={require('./assets/emsilogo.png')} style={styles.logo} />
          <Text style={styles.schoolName}>EMSI MAARIF</Text>
        </View>

        {/* Student Info */}
        <View style={styles.info}>
          <Text style={styles.label}>Nom : <Text style={styles.value}>Zouane</Text></Text>
          <Text style={styles.label}>Prénom : <Text style={styles.value}>Younes</Text></Text>
          <Text style={styles.label}>Année universitaire : <Text style={styles.value}>2025 / 2026</Text></Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#e5e7eb',
  },
  card: {
    backgroundColor: '#fff', borderRadius: 16, padding: 20, width: '85%', alignItems: 'center', elevation: 3,
  },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginBottom: 20,
  },
  logo: {
    width: 70, height: 30, marginRight: 10,
  },
  schoolName: {
    fontSize: 24, fontWeight: 'bold', color: 'green',
  },
  info: {
    alignItems: 'flex-start', gap: 8,
  },
  label: {
    fontSize: 16, color: '#6b7280', fontWeight: '500',
  },
  value: {
    fontSize: 17, color: '#111827', fontWeight: 'bold',
  },
});

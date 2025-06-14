import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import Constants from "expo-constants";

const { width } = Dimensions.get('window');

const UserProfile = () => {
  return (
    <View
   
      style={styles.container}
    >
      <View style={styles.card}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>JD</Text>
        </View>
        <Text style={styles.userName}>John Doe</Text>
        
        <LevelBar label="Strength" value={7} color="#FF6B6B" />
        <LevelBar label="Agility" value={5} color="#4ECDC4" />
        <LevelBar label="Intelligence" value={8} color="#45B7D1" />
      </View>
    </View>
  );
};

const LevelBar = ({ label, value, color }) => {
  return (
    <View style={styles.levelContainer}>
      <View style={styles.levelLabel}>
        <Text style={styles.labelText}>{label}</Text>
        <Text style={styles.valueText}>{value}/10</Text>
      </View>
      <View style={styles.levelBar}>
        <View style={[styles.levelProgress, { width: `${value * 10}%`, backgroundColor: color }]} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    
    alignItems: 'center',
    padding: 20,
  },
  card: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 20,
    padding: 30,
    width: Math.min(320, width - 40),
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 30,
    elevation: 5,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#764ba2',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  avatarText: {
    fontSize: 40,
    color: 'white',
    fontWeight: 'bold',
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 25,
    color: '#333',
  },
  levelContainer: {
    width: '100%',
    marginBottom: 20,
  },
  levelLabel: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  labelText: {
    fontSize: 14,
    color: '#555',
  },
  valueText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
  },
  levelBar: {
    height: 10,
    backgroundColor: '#e0e0e0',
    borderRadius: 5,
    overflow: 'hidden',
  },
  levelProgress: {
    height: '100%',
    borderRadius: 5,
  },
});

export default UserProfile;
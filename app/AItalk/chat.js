import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Image, FlatList, StyleSheet , Dimensions} from 'react-native';
import Constants from "expo-constants";
import { useRouter,useSegments } from 'expo-router';
import Ionicons from '@expo/vector-icons/Ionicons';
import ChatComponents from '../../src/aichat';
const { width, height } = Dimensions.get('window');
import Groq from "groq-sdk";

const ChatComponent = () => {
  //cada vegada que messages canvia, tot el component s'actualitza
  

  
 

  return (
    <View style={styles.container}>
       <ChatComponents />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    
    backgroundColor: '#232531',
  },
  
 
});

export default ChatComponent;
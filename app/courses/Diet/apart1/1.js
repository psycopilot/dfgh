
import React, { useEffect }  from "react";
import {Link} from "expo-router";
import { View, Text, StyleSheet,ScrollView, TouchableOpacity} from "react-native";
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { useRouter } from 'expo-router';
//import AsyncStorage from '@react-native-async-storage/async-storage';
import CybersecurityPresentation from '../../../../src/slider';
import {lessons1a1} from '../inici';


 
export default function inicidiets(){

  let vola=lessons1a1[0].number;
  //console.log(AsyncStorage.getItem('hello'));

    return ( <View style={styles.container}>
       
       <CybersecurityPresentation slideos={lessons1a1[0].exercicis} number={1}/> 
      </View>)
}
const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: '#f0f0f0',
    },
  
 
  });
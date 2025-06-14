import { Slot, Link} from 'expo-router';
import Main from '../src/main';
import React, {useState, useEffect, useRef, useMemo} from "react";
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import { View, Text,StyleSheet} from "react-native";
SplashScreen.preventAutoHideAsync();
export default function Layout(){
  const [fontsLoaded,error] = useFonts({
    'Rubik-Bold': require('../Lato,Rubik/Rubik/static/Rubik-Medium.ttf'),
    'Rubik-Black': require('../Lato,Rubik/Rubik/static/Rubik-Bold.ttf'),
  });

  useEffect(() => {
    if (fontsLoaded || error) {
      SplashScreen.hideAsync();
    }
    
  }, [fontsLoaded, error]);
  if (!fontsLoaded && !error) {
    return null;
  }
    return(
        <View style={styles.gran}>
            <Slot/>
        
       
        </View>
        
    )
}
const styles = StyleSheet.create({
    navbar: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      backgroundColor: '#f8f8f8',
      height: 60,
      position:'relative',
      borderBottomWidth: 1,
      borderBottomColor: '#e0e0e0',
    },
    backButton: {
      padding: 10,
      marginBottom:0,
      flex:1,
      justifyContent:"flex-end",
    },
    gran:{
        marginBottom:0,
        flex:1,
        backgroundColor:'#331645',
        justifyContent:"flex-end",
    },
    backButtonText: {
      fontSize: 20,
    },
    title: {
      fontSize: 18,
      fontWeight: 'bold',
    },
    menuButton: {
      padding: 10,
    },
    menuButtonText: {
      fontSize: 20,
    },
  });
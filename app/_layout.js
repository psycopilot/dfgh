import { Slot, Link} from 'expo-router';
import Main from '../src/main';
import React, {useState, useEffect, useRef, useMemo} from "react";
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import { View, Text,StyleSheet, TouchableOpacity} from "react-native";
SplashScreen.preventAutoHideAsync();
export default function Layout(){
  const [fontsLoaded,error] = useFonts({
    'Rubik-Bold': require('../Lato,Rubik/Rubik/static/Rubik-Medium.ttf'),
    'Rubik-Black': require('../Lato,Rubik/Rubik/static/Rubik-Bold.ttf'),
  });
  const [apareixerdisplayvariable, setApareixerdisplayvariable] = useState(false);

  useEffect(() => {
    if (fontsLoaded || error) {
      SplashScreen.hideAsync();
    }
    
  }, [fontsLoaded, error]);
  if (!fontsLoaded && !error) {
    return null;
  }
  const noneblockdisplayvariables = apareixerdisplayvariable ? 'flex' : 'none';
  console.log("noneblockdisplayvariables" + noneblockdisplayvariables);
    return(
        <View style={styles.gran}>
     
            
    
        
            <Slot/>
          <View style={[styles.variabledisplay,{display:noneblockdisplayvariables}]}>
          <TouchableOpacity style={styles.button} activeOpacity={0.7} onPress={()=>{global.nivellBusiness -=1}} >
            <Text style={styles.buttonText}>disinuir nivell</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button} activeOpacity={0.7} onPress={()=>{global.nivellBusiness +=1}} >
            <Text style={styles.buttonText}>Augmentar nivell</Text>
          </TouchableOpacity>
          </View>
       
        </View>
        
    )
}
const styles = StyleSheet.create({
  variablemenu: {
     backgroundColor: 'red',
     height: 60,
     width:60,
     position:'absolute',
     top:40,
     zIndex: 1,
  },
  variabledisplay: {
     backgroundColor:'blue',
     height:200,
     display:'flex',
     flexDirection:'row',
     gap:'10px',
     width:200,   
  },

  button:{
    backgroundColor: '#6200EE',
    padding:10 ,
    borderRadius: 5,
    alignItems: 'center',
    width:70,
    justifyContent: 'center',
    marginTop: 20,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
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
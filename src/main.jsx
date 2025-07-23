import React from 'react'
import { Text, View, TouchableOpacity,StyleSheet,Dimensions} from 'react-native'
import Constants from "expo-constants";
import {Link} from "expo-router";
import { FontAwesome } from '@expo/vector-icons';
import { useRouter, useSegments  } from 'expo-router';
const { width, height } = Dimensions.get('window');
const Barranav = () =>{
  const router = useRouter();
  const segments = useSegments();
  const surtnavbar =segments.includes("chat");

    return(

        <View style={[styles.navbar, {display:surtnavbar ?'none':'true'}]}>
           
      <TouchableOpacity style={styles.navItem} onPress={() => router.push('/')}>
        <FontAwesome name="home" size={34} color="#fff" />
       
      </TouchableOpacity>
    <TouchableOpacity style={styles.navItem} onPress={() => router.push('/provarelaciona')}>
        <FontAwesome name="search" size={34} color="#fff" />
   
      </TouchableOpacity>
     
      <TouchableOpacity style={styles.navItem} onPress={() => router.push('/books')}>
        <FontAwesome name="plus-circle" size={34} color="#fff" />
       
      </TouchableOpacity>
      
      <TouchableOpacity style={styles.navItem} onPress={() => router.push('/settings')}>
        <FontAwesome name="cog" size={34} color="#fffeff" />
        
      </TouchableOpacity>
    </View>

 
 
    )
}
const styles = StyleSheet.create({
    navbar: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    borderRadius:40, 
       backgroundColor: '#333645',
       position:'absolute',
       zIndex:100000,
      color:'#fff',
      bottom:Constants.statusBarHeight/2,

   
      height: height*0.09,
      width:width*0.92,
      marginLeft:width*0.04,
    },

    backButton: {
      padding: 10,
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
    navItem:{
        textAlign:'center',
        marginBottom:height*0.003,
        alignItems:'center',
        width: width*0.20,
    },
    navText:{
    
      color:'#fff',
  }
  });
export default Barranav;

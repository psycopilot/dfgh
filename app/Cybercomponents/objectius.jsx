import React from 'react';
import { View, Text, Image, StyleSheet, Dimensions } from 'react-native';
import { useFonts } from 'expo-font';
import Colors from "../colors";
const { width: SCREEN_W, height: SCREEN_H } = Dimensions.get('window');
// Datos de ejemplo para los tres elementos principales
const data = [
  { id: '1', icon: require('./fishing net.png'), subtitle: 'To harvest personal data and contacts' },
  { id: '2', icon: require('./aHackerMask.png'), subtitle: 'To impersonate our identity' },
  { id: '3', icon: require('./dollar.png'), subtitle: 'To carry out transfers to their account or make purchases without our consent' },
];

export default function PrincipalList() {
  const [fontsLoaded] = useFonts({
    'Rubik-Bold': require('../../Lato,Rubik/Rubik/static/Rubik-Medium.ttf'),
    'Rubik-BlackBo': require('../../Lato,Rubik/Rubik/static/Rubik-Black.ttf'),
    'Rubik-Italic': require('../../Lato,Rubik/Rubik/static/Rubik-MediumItalic.ttf'),
    'Merriweather': require('../../Lato,Rubik/Merriweather/static/Merriweather_24pt-BoldItalic.ttf'),
    'abril': require('../../Lato,Rubik/AbrilFatface-Regular.ttf'),
  });

  if (!fontsLoaded) {
    return null; // O un componente de carga
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Objectives </Text>
      {data.map(item => (
        <View key={item.id} style={styles.itemContainer}>
          <View style={styles.lesson}><Image source={item.icon} style={{width:'90%',height:'90%', marginLeft:'5%', marginTop:'5%'}}/></View>
          <View style={[styles.lesson,{top:5, backgroundColor:'#94d9fb',zIndex:0}]}></View>
          <Text style={styles.subtitle}>{item.subtitle}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.FonsDark0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontFamily: 'Rubik-BlackBo',
    fontSize: 30,
    color: 'white',
    marginBottom: 20,
  },
  itemContainer: {
    alignItems: 'center',
    marginVertical: 10,
  },
  icon: {
    width: 120,
    height: 120,
    marginBottom: 5,
  },
  subtitle: {
    fontFamily: 'Rubik-Bold',
    fontSize: 16,
    color: 'white',
    marginTop:120,
    textAlign:'center',
    width:SCREEN_W,
    letterSpacing:-0.9,
  },
    lesson: {
        width: 100,
        height: 90,
        backgroundColor:'white',
        borderRadius: 20,
        position:'absolute',
        zIndex:10,
        elevation: 3,
  },
});

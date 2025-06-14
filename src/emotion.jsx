import React, { useState, useMemo, useCallback } from 'react';
import { StyleSheet, Text, View, Dimensions, TouchableOpacity, Image, FlatList } from 'react-native';
import Constants from "expo-constants";
import Entypo from '@expo/vector-icons/Entypo';
import RNPickerSelect from 'react-native-picker-select';

import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
const { width, height } = Dimensions.get('window');
const MoodTrackerCard = ({Feeling,descripcio,notienfermetat,notienfermetat2}) => {
    let sentimiento = Feeling ;
    const diccionario = useMemo(() => ({
        "Happy": ["emoticon", "green"],
        "Sad": ["emoticon-cry", "#7397FB"],
        "Angry": ["emoticon-angry", "red"],
        "In love": ["emoticon-kiss", "pink"],
        "Sick": ["emoticon-sick", "purple"],
    }), []);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [selectedValue, setSelectedValue] = useState('chevron-up');
    const options = [
      { label: 'Opción 1', value: 'opcion1' },
      { label: 'Opción 2', value: 'opcion2' },
      { label: 'Opción 3', value: 'opcion3' },
    ];
  
    const toggleDropdown = () => {
      setIsDropdownOpen(!isDropdownOpen);
      if(selectedValue=="chevron-up"){
      setSelectedValue("chevron-down");
    }
    else{
        setSelectedValue("chevron-up");
    }
    };
  
    const onOptionPress = useCallback((value) => {
        setSelectedValue(value);
        setIsDropdownOpen(false);
    }, []);
  return (
    <View style={styles.container}>
     
      <View style={styles.card}>
        <View style={styles.icones}>
            <TouchableOpacity style={{zIndex:10000}}onPress={notienfermetat} >
      <Image
        source={require('../img/Anxiety.png')}
        style={styles.image}
      /></TouchableOpacity>
       <TouchableOpacity style={{zIndex:10000}}onPress={notienfermetat2} >
       <Image
        source={require('../img/Depression.png')}
        style={styles.image}
      /></TouchableOpacity>
      </View>
        <View style={styles.header}>
          <Text style={{color:'#9499BB'}}>TODAY, 10 AUGUST</Text>
          <Text>...</Text>
        </View>
        <Text style={styles.mood}>{sentimiento} </Text>
        <View style={styles.details}>
          <View style={[styles.emoji,{backgroundColor:diccionario[sentimiento][1]}]}>
            <Text style={{color:'white'}}><MaterialCommunityIcons name={diccionario[sentimiento][0]} size={24} color="white" /></Text>
          </View>
          <Text>
            <Text style={styles.icon}></Text>     <TouchableOpacity style={styles.dropdownButton} onPress={toggleDropdown}>
        <Text style={styles.dropdownButtonText}><Entypo name={selectedValue} size={16} color="gold" /><Text style={[{marginBottom:30
        },{color:'white'},{fontWeight:'bold'}]}>Day Summary</Text></Text>
      </TouchableOpacity>
      {isDropdownOpen && (
        <View style={styles.dropdown}>
         <Text style={[{width:width*0.71},{color:'#9499BB'}]}>{descripcio}</Text>
        </View>
      )} <Text style={styles.icon}></Text> 
      
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {

   
    alignItems:'center',
 
  },

 

  icones:{
    position:'absolute',
    right:width*0.01,
    bottom:0,
    flexDirection: 'row',
  },
  image:{
    width:width*0.17,
    height:width*0.17,
 
  },
  imagepopup:{
    width:width*0.42,
    height:width*0.42,
 
  },
  card: {
    backgroundColor: '#333645',
    borderRadius: 10,
    boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)',
    padding: 15,
    marginTop:Constants.statusBarHeight,
    width: width*0.9,
  },
  dropdownButtonText:{
    fontSize:16,
    letterSpacing:-1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
    color: '#888',
    fontSize: 14,
  },
  mood: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 10,
  },
  details: {
    flexDirection: 'row',
    alignItems: 'center',
    fontSize: 14,
    color: '#666',
  },
  dropdowm:{
       width:200,
  },
  emoji: {
    width: 40,
    height: 40,
    backgroundColor: '#8cd37c',
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    fontSize: 24,
    marginRight: 10,
  },
  icon: {
    marginRight: 5,
  },
});
const pickerSelectStyles = StyleSheet.create({
    inputIOS: {
      fontSize: 16,
      paddingVertical: 12,
      paddingHorizontal: 10,
      borderWidth: 1,
      borderColor: 'gray',
      borderRadius: 4,
      color: 'black',
      paddingRight: 30, // to ensure the text is never behind the icon
    },
    inputAndroid: {
      fontSize: 16,
      paddingHorizontal: 10,
      paddingVertical: 8,
      borderWidth: 0.5,
      borderColor: 'gray',
      borderRadius: 8,
      color: 'black',
      paddingRight: 30, // to ensure the text is never behind the icon
    },
  });
export default MoodTrackerCard;
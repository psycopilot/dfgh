import React, { useState, useCallback, useMemo } from 'react';
import Main from '../src/main';
import { StyleSheet, Text, View, Dimensions, TouchableOpacity, Image, FlatList } from 'react-native';
import Constants from "expo-constants";
import Entypo from '@expo/vector-icons/Entypo';
import RNPickerSelect from 'react-native-picker-select';
import Diary from "../src/emotion";
import Aichat from "../src/aichat";
import Calendar from "../src/calendar";
import Journal from "../src/journal";
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import AntDesign from '@expo/vector-icons/AntDesign';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
const { width, height } = Dimensions.get('window');

const Tab = React.memo(({ isActive, onPress, title }) => (
    <TouchableOpacity onPress={onPress} style={styles.divisio}>
      <Text style={styles.blues}>{title}</Text>
      {isActive && <View style={styles.barrablava}></View>}
    </TouchableOpacity>
  ));
  
const MoodTrackerCard = () => {
    const [isVisibleJournalCalendar, setIsVisibleJournalCalendar] = useState(true);
    const [isVisiblechat, setIsVisiblechat] = useState(true);
    // Memoized event handlers
    const showJournal = useCallback(() => setIsVisibleJournalCalendar(true), []);
    const showCalendar = useCallback(() => setIsVisibleJournalCalendar(false), []);

    const [views, setViews] = useState([]);

    const Cerrarpopup = useCallback(() => {
        setIsVisible(prev => !prev);
        console.log("Popup toggled");
      
    }, []);

 

  

    const addNewView = (Feeling,descripcio) => {
        console.log("e");
        setViews(prevViews => [...prevViews, { id: prevViews.length, text: Feeling, descripcios:descripcio }]);
        console.log("això es views"+JSON.stringify(views));
        console.log("aixo es descripcio"+ descripcio)
    };

    const notienfermetat = useCallback(() => {
        setIsVisibleenfermetat(prev => !prev);
        console.log("enviat");
    }, []);
    const notienfermetat2 = useCallback(() => {
        setIsVisibleenfermetat2(prev => !prev);
        console.log("enviat");
    }, []);
    
    // Memoize styles to avoid inline style recalculation
    const containerStyle = useMemo(() => ({
        width: width * 0.8,
        marginBottom: 40
    }), []);

    return (
        <View style={styles.container}>
        {/** Barra nav */}
        {isVisiblechat && <View style={styles.slide}>
          <Tab isActive={isVisibleJournalCalendar} onPress={showJournal} title="Journal" />
          <Tab isActive={!isVisibleJournalCalendar} onPress={showCalendar} title="Calendar" />
        </View>}
  
        {isVisibleJournalCalendar ? (
          <Journal desapareixerbarra={setIsVisiblechat}/>
        ) : (
          <Calendar />
        )}
          {isVisiblechat &&    <Main />}
      </View>
    );
};
  

const styles = StyleSheet.create({
  container: {
    flex:1,
    display:'block',
    justifyContent:'flex-start',
    alignItems:'center',
    backgroundColor: '#232531',
  },
  barrablava:{
    width:width*0.175,
    height:height*0.01,
    zIndex:1000,
    position:'absolute',
    top:height*0.058,
    borderRadius:5,
    backgroundColor:'red',
    
  
  },
  blues:{

    
 
    width:'50%',
    borderRadius:5,
    zIndex:100,
    fontSize:17,
    fontWeight:'bold',
    color:'white',
    textAlign:'center',
    textAlignVertical:'center',
  },
  divisio:{
    width:'50%',
    paddingBottom:'1%',
    textAlignVertical:'center',
    color:'white',
    textAlign:'center',
    alignContent:'center',
    alignItems:'center',
    justifyContent:'center',
    fontWeight:'bold',
    
  },
  slide:{

        flexDirection:'row',
        borderBottomColor:'#2f3336',
        borderRadius:5,
        borderBottomWidth:3,
        height:height*0.07,
        width:width,
        marginTop:Constants.statusBarHeight+10,
  },
  alertaenfermetattitol:{
    fontSize:28,
    marginTop:-13,
    letterSpacing:-0.9,
    fontWeight:'bold',
    color:'white',
  },
  explicacioalerta:{
    textAlign:'center',
    color:'#9499BB',
    letterSpacing:-0.4,
  },
  alertaenfermetat:{
    backgroundColor: '#323645',
    alignContent:'center',
    alignItems: 'center',
    borderRadius: 10,
    boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)',
    padding: 5,
    height:height*0.44,
    position:'absolute',
    zIndex:50,
    marginTop:Constants.statusBarHeight+250,
    width: width*0.9,
  },
  imagepopups:{
    width:width*0.32,
    height:width*0.32,
 
  },
  cross:{
    position:'absolute',
    top:width*0.015,
    right:width*0.03,
  },
  talkwithai:{
    fontWeight:'bold',
    fontSize:15,
    color:'white',
  },
  ombra:{
    width:width,
    height:height,
    zIndex:10,
    backgroundColor:'rgba(0,0,0,0.9)',
    opacity:0.5,
    position:'absolute',
  },
  titulopopup:{
    fontSize:15,
    color:'white',
    letterSpacing:-0.2,
    fontWeight:'bold',
  },
  imagepopup:{

    width:width*0.25,
    height:width*0.25,
    position:'relative',
    top:0,
    left:width*0.07,
  },
  Textos:{
    position:'absolute',
    left:width*0.35,
    top:width*0.01,
    width:width*0.45,
  },
  popup:{
    width:width*0.9,
    height:height*0.3,
    backgroundColor:'#333645',
    position:'absolute',
    zIndex:100,
    borderRadius:20,
    flex:1,
    alignItems:'flex-end',
    flexDirection:'row',
    alignContent:'center',
    justifyContent:'center',
    top:height*0.3,
  },
  headers:{
    position:'absolute',
    top:width*0.08,
    left:0,
},
  lesson: {
    width: width*0.8,
    height: 50,
    backgroundColor:"#88FB98",
    borderRadius: 50,
  
    justifyContent: 'center',
    alignItems: 'center',

 
    elevation: 3,
  },
  butoia:{
      width: width*0.15,
      height:width*0.15,
      borderRadius:40,
      position:'absolute',
      right:width*0.05,
      top:height*0.8,
      alignContent:'center',
      alignItems:'center',
      justifyContent:'center',
  },
  textbutoia:{
    fontSize:25,
  },
  card: {
    backgroundColor: 'white',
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
    color: '#333',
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
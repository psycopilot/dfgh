import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { useFonts } from 'expo-font';
import Constants from "expo-constants";
const { width,height } = Dimensions.get('window');

const Calendar = () => {
  // Load fonts
  let dias = [
    { dia: 27, valor: true },
    { dia: 28, valor: true },
    { dia: 29, valor: true },
    { dia: 30, valor: true },
    { dia: 1, valor: true },
    { dia: 2, valor: true },
    { dia: 3, valor: false },
    { dia: 4, valor: true },
    { dia: 5, valor: false },
    { dia: 6, valor: true },
    { dia: 7, valor: false },
    { dia: 8, valor: true },
    { dia: 9, valor: false },
    { dia: 10, valor: true },
    { dia: 11, valor: true },
    { dia: 12, valor: true },
    { dia: 13, valor: false },
    { dia: 14, valor: false },
    { dia: 15, valor: true },
    { dia: 16, valor: true },
    { dia: 17, valor: false },
    { dia: 18, valor: true },
    { dia: 19, valor: false },
    { dia: 20, valor: true },
    { dia: 21, valor: true },
    { dia: 22, valor: false },
    { dia: 23, valor: false },
    { dia: 24, valor: true },
    { dia: 25, valor: true },
    { dia: 26, valor: false },
    { dia: 27, valor: false },
    { dia: 28, valor: true },
    { dia: 29, valor: false },
    { dia: 30, valor: true },
    { dia: 31, valor: false }
];
let count = dias.filter(dia => dia.valor === true).length;
// Algoritmo para añadir la nueva propiedad en base a las condiciones
dias.forEach((item, index, arr) => {
    if (!item.valor) {
        item.tipo = "no";
    } else {
        let prev = arr[index - 1] ? arr[index - 1].valor : false;
        let next = arr[index + 1] ? arr[index + 1].valor : false;

        if (!prev && !next) {
            item.tipo = "unico";
        } else if (!prev && next) {
            item.tipo = "primero";
        } else if (prev && next) {
            item.tipo = "continuacion";
        } else if (prev && !next) {
            item.tipo = "final";
        }
    }
});

// Imprime el resultado
console.log(dias);
  const [fontsLoaded] = useFonts({
    'Nunito-Regular': require('../Lato,Rubik/Nunito/Nunito-VariableFont_wght.ttf'),
  });

  // Hooks
  const [selectedMonth, setSelectedMonth] = useState('May');
  const [selectedYear, setSelectedYear] = useState('2020');

  // Early return if fonts are not loaded
  if (!fontsLoaded) {
    return <View style={styles.loading}><Text>Loading...</Text></View>;
  }

  return (
    <View style={styles.calendar}>
      <View style={styles.opts}>

        <View style={styles.pickerContainer}>
  
          <View style={styles.select}>
          <Text style={styles.titulo}>ESTE MES HAS HABLADO:</Text>
          <Text style={styles.subtitulo}>{count} dias</Text>
            {/* Add more years as needed */}
          </View>
        </View>
      </View>

      <View style={styles.body}>
        <View style={styles.days}>
          {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, index) => (
            <Text key={index} style={styles.dayText}>{day}</Text>
          ))}
        </View>

        <View style={styles.dates}>
          {dias.map((date, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.date,
                date.tipo ==="unico" && styles.dateunico,
                date.tipo == "primero" && styles.dateRangeStart,
                date.tipo === "final" && styles.dateRangeEnd,
                date.tipo === "continuacion" && styles.dateSelected,
                date.tipo === "no" && styles.dateRangeEn,
              ]}
            ><View style={[styles.dateText, 
                index === 20 && styles.dateRangeEndText]}>
              <Text style={[{textAlign:'center'},index < 4 && styles.dateGrey]}>{date.dia}</Text></View>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.buttons}>
        <TouchableOpacity style={[styles.button, styles.buttonGrey]} onPress={()=>{}}>
          <Text style={[styles.buttonText, { fontWeight: '900' }]}>Back</Text>
        </TouchableOpacity>
        
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  calendar: {
    width: width * 0.9,
    paddingHorizontal: 20,
    borderRadius: 34,
    alignContent: 'center',
    marginTop:Constants.statusBarHeight,
    alignItems: 'center',
    backgroundColor: '#333645',
  },
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  dateText: {
    fontWeight: '900',
    fontFamily:'Nunito-Regular',
  },
  titulo:{
    textAlign:'center',
    marginTop:10,
    fontWeight:'bold',
  },
  subtitulo:{
      textAlign:'center',
      marginTop:8,
  },
  opts: {
    backgroundColor: '#333645',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 20,
    width:"80%",
    paddingHorizontal: 20,
    borderTopLeftRadius: 34,
    borderTopRightRadius: 34,
  },
  pickerContainer: {
    flex: 1,
    marginRight: 10,
  },
  select: {
    backgroundColor: '#f3f4f6',
    borderRadius: 15,
    justifyContent: 'flex-start',
    height: 80,
  },
  body: {
    backgroundColor: '#fff',
    alignContent: 'center',
    alignItems: 'center',
    width: width * 0.9,
  },
  days: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingBottom: 10,
    width: width * 0.9,
    paddingHorizontal: 20,
    backgroundColor: '#333645',
  },
  dayText: {
    textAlign: 'center',
    fontWeight: '700',
   
    fontSize: 16,
    color: 'white',
  },
  dates: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',

  },
  date: {
    textAlign: 'center',
    width: '14.28%',
    height: 50,
    alignItems: 'center',
    lineHeight: 50,
    fontWeight: '600',
    fontSize: 16,
    marginBottom:2,
    justifyContent: 'center',
    position: 'relative',
  },
  dateSelected: {
    color: '#ff374b',
    zIndex: 1000,
    borderRadius: 0,
    backgroundColor: '#ffeaec',
  },
  dateRangeStart: {
    borderTopLeftRadius: 15,
    borderBottomLeftRadius: 15,
    backgroundColor: '#ffeaec',

  },
  dateunico: {
    borderRadius:15,
    backgroundColor: '#ffeaec',
  },
  dateRangeEnd: {
    borderTopRightRadius: 15,
    borderBottomRightRadius: 15,
    backgroundColor: '#ffeaec',
    color: 'white',
    zIndex: 1,
  },
  dateRangeEndText: {
    borderRadius:15,
    textAlign:'center',
    justifyContent:'center',
    backgroundColor: '#ff374b',
    color: 'white',
    height:'100%',
    width:'100%',
    zIndex: 1,
  },
  dateGrey: {
    color: 'grey',

  },
  dateRangeEn:{

  },
  button: {
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 20,
    fontWeight: '700',
    fontSize: 16,
  },
  buttonGrey: {
    backgroundColor: '#f3f4f6',
    color:'grey',
  },
  buttonPrimary: {
    backgroundColor: '#1752ff',
    color: '#fff',
  },
});

export default Calendar;

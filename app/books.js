import React from 'react';
import { View, ScrollView, Image,Text, StyleSheet, Dimensions } from 'react-native';

const { width,height } = Dimensions.get('window');

const LevelBar = React.memo(({ value, color }) => {

  return (
    <View style={styles.levelContainer}>
      <View style={styles.levelLabel}></View>
      <View style={styles.levelBar}>
        <View style={[styles.levelProgress, { width: `${value}%`, backgroundColor: color }]} />
      </View>
    </View>
  );
});
const images = [
  require('../img/books/book2.jpg'),
  require('../img/books/book3.jpg'),
  require('../img/books/book1.jpg'),
  require('../img/books/book4.jpg'),
  require('../img/books/book5.jpg'),
  require('../img/books/book6.jpg'),
  require('../img/books/book7.jpg'),
  require('../img/books/book8.jpg'),
];

const HorizontalSlider = () => {
  return (<View style={[ {height:height},{backgroundColor:'#111827'},{justifyContent:'center'}]}>
     <View style={styles.bloque}>
      <Text style={styles.titol}>MENTAL HEALTH LEVEL</Text>
      <ScrollView 
       horizontal
    
      showsHorizontalScrollIndicator={false}
      style={styles.scrollView}
      >
             
        <View  style={[styles.imageContainer,{marginLeft:40}]}>
          <View style={styles.image} ><Image source={ require('../img/level1.png')} style={styles.images}/><Text style={styles.nivel}>LEVEL 1</Text></View>
        </View>
        <View  style={styles.imageContainer}>
          <View style={styles.image} ><Image source={ require('../img/level1.png')} style={styles.images}/><Text style={styles.nivel}>LEVEL 1</Text></View>
        </View>
        <View  style={styles.imageContainer}>
          <View style={styles.image} ><Image source={ require('../img/level1.png')} style={styles.images}/><Text style={styles.nivel}>LEVEL 1</Text></View>
        </View>
        <View  style={[styles.imageContainer,{marginRight:20}]}>
          <View style={styles.image} ><Image source={ require('../img/level1.png')} style={styles.images}/><Text style={styles.nivel}>LEVEL 1</Text></View>
        </View>
        <LevelBar label={"hola"} value={ 100 / 2} color={"red"} />
  
      </ScrollView>
      
      
     </View>
   
    </View>
  );
};

const styles = StyleSheet.create({
  scrollView: {
   
   
    marginRight:width*0.2,
    width:width*1,
    height:height*0.37,

  },
  nivel:{textAlign:'center',position:'absolute',bottom:20, width:'100%',
    fontFamily:'Rubik-Black',
    fontSize:20,
    color:'white'  },
  images:{
    width:'100%',
    borderRadius:20,
    height:'100%',
  },
  levelContainer: {
    width: '100%',
    bottom:10,
    position:'absolute',
  },
  levelLabel: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
    width: width,
  },
  levelBar: {
    height: 10,
    backgroundColor: '#fff',
    borderRadius: 5,
    position: 'relative',
    //width: '100%'-40,
  },
  levelProgress: {
    height: '100%',
    borderRadius: 5,
  },
  bloque:{
   
    marginBottom:20,
  },
  titol:{
    fontWeight:'bold',
    color:'white',
    fontSize:23,
    alignContent:'center',
    width:'100%',
    marginBottom:8,
    marginLeft:15,

  },
  imageContainer: {
    width: width*0.35,
    height: width*0.62,
    marginHorizontal:4,
    
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    borderRadius:10,
    width: '100%',

    height: '100%',
    resizeMode: 'cover',
  },
});

export default HorizontalSlider;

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
  return (<View style={[{width:width}, {height:height},{backgroundColor:'black'}]}>
     <View style={styles.bloque}>
      <Text style={styles.titol}>BOOKS</Text>
      <ScrollView 
       horizontal
    
      showsHorizontalScrollIndicator={false}
      style={styles.scrollView}
      >
      {images.map((image, index) => (
        <View key={index} style={styles.imageContainer}>
          <Image source={  image } style={styles.image} />
        </View>
       ))}
      </ScrollView>
     </View>
     <View style={styles.bloque}>
      <Text style={styles.titol}>BOOKS</Text>
      <ScrollView 
       horizontal
    
      showsHorizontalScrollIndicator={false}
      style={styles.scrollView}
      >
      {images.map((image, index) => (
        <View key={index} style={styles.imageContainer}>
          <Image source={  image } style={styles.image} />
        </View>
       ))}
      </ScrollView>
     </View>
    </View>
  );
};

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
    
    width:width*1,
    height:height*0.9,
    backgroundColor:'black',
  },
  bloque:{
    height:width*0.5,
    marginBottom:20,
  },
  titol:{
    fontWeight:'bold',
    color:'white',
    fontSize:18,
    marginBottom:8,
    marginLeft:15,

  },
  imageContainer: {
    width: width*0.25,
    height: width*0.42,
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

import React from 'react';
import { View, Text, StyleSheet, Dimensions, Image, TouchableOpacity } from 'react-native';
import Constants from "expo-constants";


const { width, height } = Dimensions.get('window');
const route = '/'
const UserProfile = () => {
  return (
    <View
   
      style={styles.container}
    >
      <View style={styles.card}>
        <View style={styles.avatar}>
              <Image
              source={require('../img/einesp.png')}
              style={styles.image}
              resizeMode="cover"
            />
        </View>
        <Text style={styles.userName}>John Doe</Text>
        <View style={styles.line} />
        <Text style={styles.userDescription}>Boss</Text>
      </View>
      <View style={styles.cardserver}>
        <View style={styles.contenidorimatge}>
          <Image
                source={require('../img/server.png')}
                style={styles.imageserver}
                resizeMode="cover"
          />
        </View>
        <View style={styles.contenidorbutoserver}>
              <TouchableOpacity style={[styles.category,{backgroundColor:'#cb9fff'},{zIndex:2}]} onPress={() => { pantallacarga() }}>
                    <Text style={styles.categoryIcon}>Hola</Text>{/*walking mobile-alt user-friends hand-holding-heart hands-helping*/}
                    <Text style={styles.categoryName}>Hola</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.category,{backgroundColor:'#563E72'}, {position:'absolute'}, {top:height*0.04},{zIndex:0}]} onPress={() => router.push()}>
                    <Text style={styles.categoryIcon}>Hola</Text>{/*walking mobile-alt user-friends hand-holding-heart hands-helping*/}
                    <Text style={styles.categoryName}>Hola</Text>
              </TouchableOpacity>
              
       </View>
       
      </View>
              <Text style={styles.userName}>Manage permissions</Text>
        <View style={styles.lineserver} />

    </View>
  );
};


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#232531',
    alignItems: 'center',

  },
    contenidorimatge: {
    
    width: width * 0.5,
    alignItems: 'center',
    justifyContent: 'center',


     

  },
  contenidorbutoserver: {
    
    height: height * 0.2,
    justifyContent: 'center',

    alignItems: 'center',
    width: width * 0.5,

  },
    categoryIcon: {
    fontSize: 25,
    textAlign:'center',
  
    alignItems:'center',
    marginBottom: 10,
  },
  categoryName: {
     fontSize: 12,

    fontFamily:'Rubik-Black',
    color: 'white',
    textAlign:'center',
  },
    category: {
  
    backgroundColor: '#cb9fff',//#b6f36a #fd9a63 #94dfb #fede67
    borderRadius: 8,
    padding: width*0.05,
    height:width*0.25,
    width: width*0.40,
    margin:5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  line: {
    width: 64,                     // 4 rem  (Tailwind w-16)
    height: 4,                     // 0.25 rem (Tailwind h-1)
    backgroundColor: '#3B82F6',    // Tailwind blue-500
    borderRadius: 9999,            // rounded-full
    alignSelf: 'center',           // mx-auto  →  center
    marginBottom: 12,              // pequeño espacio antes del texto
  },
    lineserver: {
    width: 64,                     // 4 rem  (Tailwind w-16)
    height: 4,                     // 0.25 rem (Tailwind h-1)
   backgroundColor:'#cb9fff',    // Tailwind blue-500
    borderRadius: 9999,            // rounded-full
    alignSelf: 'center',           // mx-auto  →  center
    marginBottom: 12,              // pequeño espacio antes del texto
  },
  image: {
    width: 510,
    height: 250,

   
    alignItems: 'center',
    justifyContent: 'center',
    left:0,
    margin:0,
    padding:0,

    
  },
   imageserver: {
    width: 160,
    height: 170,

   
    alignItems: 'center',
    justifyContent: 'center',

    right:0,
    margin:0,
    padding:0,

    
  },
  card: {
    backgroundColor: '#232531',
    padding:30,
    width: '100%',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 30,
    elevation: 5,
  },
   cardserver: {
    backgroundColor: '#232531',
    width: '100%',
     flexDirection: 'row', 
 
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 30,

  },
  avatar: {
    width: 300,
    height: 190,
    borderRadius: 50,

    marginBottom: 20,
   
  },
  avatarText: {
    fontSize: 40,
    color: 'white',
    fontWeight: 'bold',
  },
  userName: {
    fontSize: 24,
    fontWeight: '900',
    marginBottom: 5,
    color: '#fff',
  },
  userDescription: {
    fontSize: 15,
    fontWeight: '900',
    marginBottom: 5,
    color: '#fff',
  },
  levelContainer: {
    width: '100%',
    marginBottom: 20,
  },
  levelLabel: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  labelText: {
    fontSize: 14,
    color: '#555',
  },
  valueText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
  },
  levelBar: {
    height: 10,
    backgroundColor: '#e0e0e0',
    borderRadius: 5,
    overflow: 'hidden',
  },
  levelProgress: {
    height: '100%',
    borderRadius: 5,
  },
});

export default UserProfile;
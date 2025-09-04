import React, {useRef} from 'react';
import { View, Button,Text, StyleSheet, Dimensions, Image, TouchableOpacity, Animated,TouchableWithoutFeedback } from 'react-native';
import Constants from "expo-constants";
import Colors from "./colors";
import { Ionicons, MaterialIcons, FontAwesome, Entypo } from '@expo/vector-icons';
const { width, height } = Dimensions.get('window');
const route = '/'
const UserProfile = () => {
   const translatey = useRef(new Animated.Value(0)).current;

  const animateTo = (y) => {
    translatey.stopAnimation();
    Animated.timing(translatey, {
      toValue: y,
      duration: 350,
      useNativeDriver: true,
    }).start();
  };

  return (
    <View
   
      style={styles.container}
    >
<Animated.View style={[{position:'absolute',width:'100%',height:'100%', transform: [{ translateY: translatey }] }]}>
  <TouchableWithoutFeedback onPress={() =>{}}>
            <Animated.View style={[styles.popupBackdrop, { opacity: 1 }]} />
  </TouchableWithoutFeedback>
  <Animated.View style={[styles.popupWrapper,]}>
     <View style={styles.popupContent}>
        <View style={styles.popupIconWrapper}>
          <View style={styles.popupIconBg}>
              <Text><FontAwesome name="check" size={24} color="white" /></Text>
          </View>
        </View>
          <Text style={styles.popupContentTitle}>Correct!</Text>
          <Text style={styles.popupContentMessage}>    
              Great job! Your answer is correct.
           </Text>
    </View>
            <TouchableOpacity
              onPress={() => setShowPopupCorrect(false)}
              style={styles.popupCloseButton}
            >
            </TouchableOpacity>
  </Animated.View>
   

</Animated.View>
  <View style={styles.buttons}>
        <Button title="Ir a 200" onPress={() => animateTo(200)} />
        <Button title="Ir a -60" onPress={() => animateTo(-60)} />
      </View>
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
  buttons: {
    position: "absolute",
    bottom: 40,
    left: 24,
    right: 24,
    flexDirection: "row",
    justifyContent: "space-between",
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
    popupBackdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.2)',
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
    page: {
      position: 'absolute',
      top: 0, left: 0, right: 0, bottom: 0,
    },
    popupContainer: {
      flex: 1,
      backgroundColor: '#f9fafb',
      padding: 16,
      justifyContent: 'center',
    },
    popupCenteredContent: {
      alignItems: 'center',
    },
    popupMainTitle: {
      fontSize: 24,
      fontWeight: 'bold',
      marginBottom: 16,
    },
    popupSubtitle: {
      color: '#4b5563',
      textAlign: 'center',
    },
    popupBackdrop: {
      ...StyleSheet.absoluteFillObject,
      backgroundColor: 'rgba(0,0,0,0.2)',
    },
    popupWrapper: {
      position: 'absolute',
      bottom: 0,
      width: '100%',
      maxHeight: '80%',
      backgroundColor: Colors.VerdClar,
      borderTopLeftRadius: 24,
      paddingBottom:20,
      borderTopRightRadius: 24,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: -4 },
      shadowOpacity: 0.3,
      shadowRadius: 8,
      elevation: 10,
    },
     wrongpopupWrapper: {
      position: 'absolute',
      bottom: 0,
      width: '100%',
      maxHeight: '80%',
      paddingBottom:20,
      backgroundColor: Colors.vermellClar,
      borderTopLeftRadius: 24,
      borderTopRightRadius: 24,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: -4 },
      shadowOpacity: 0.3,
      shadowRadius: 8,
      elevation: 10,
    },
    popupContent: {
      padding: 24,
      alignItems: 'center',
    },
    popupIconWrapper: {
      marginBottom: 12,
    },
    popupIconBg: {
      backgroundColor: Colors.VerdFosc,
      borderRadius: 24,
      padding: 12,
    },
     WrongpopupIconBg: {
      backgroundColor: Colors.vermellFosc,
      borderRadius: 24,
      padding: 12,
    },
    popupContentTitle: {
      fontSize: 24,
      letterSpacing:-1.1,
      fontFamily:'Rubik-Black',
      color: '#ffffff',
      marginBottom: 8,
    },
    popupContentMessage: {
      color: '#ecfff5ff',
      textAlign: 'center',
      fontWeight:'bold',
    },
    popupCloseButton: {
      position: 'absolute',
      top: 16,
      right: 16,
    },
  levelProgress: {
    height: '100%',
    borderRadius: 5,
  },
});

export default UserProfile;
import React, { useRef, useEffect, useState } from 'react';
import { View, Text, Image, Animated, TouchableOpacity, Dimensions, StyleSheet, Vibration } from 'react-native';
import Colors from "../colors";
const { width: SCREEN_W, height:SCREEN_H } = Dimensions.get('window');

export default function BeeAttackComponent() {
  // Estado para la imagen principal
  const [imagenActual, setImagenActual] = useState(require('./llapis.png'));
 const vibration = useRef(null);  
  // Valores animados para X e Y
  const transX = useRef(new Animated.Value(0)).current;
  const transY = useRef(new Animated.Value(0)).current;
  const startVibration = () => {
    // Detén la animación previa si existía
    vibration.current?.stop();
    const amplitude = 1;      // px de recorrido (ajusta libremente)
    const dur = 30;           // ms cada “sacudida”
    vibration.current = Animated.loop(
      Animated.sequence([
        Animated.timing(transX, { toValue:  amplitude, duration: dur, useNativeDriver: true }),
        Animated.timing(transY, { toValue:  amplitude, duration: dur, useNativeDriver: true }),
        Animated.timing(transX, { toValue: -amplitude, duration: dur, useNativeDriver: true }),
        Animated.timing(transY, { toValue: -amplitude, duration: dur, useNativeDriver: true }),
        Animated.timing(transX, { toValue: 0,          duration: dur, useNativeDriver: true }),
        Animated.timing(transY, { toValue: 0,          duration: dur, useNativeDriver: true }),
      ])
    );

    vibration.current.start();
  };
  const stopVibration = () => {
  vibration.current?.stop();
  vibration.current = null;        // marca que ya no hay animación
  transX.setValue(0);              // deja las abejas en reposo
  transY.setValue(0);
};

  const toggleVibration = () => {
    setImagenActual(prev =>
      prev === require('./flor.png')
        ? require('./llapis.png')
        : require('./flor.png')
    );
  if (vibration.current) {
    stopVibration();
  } else {
       stopVibration();
  }
};

  


  // Función para alternar imagen y vibración

  return (
    <View style={styles.contenedor}>
      <Text style={styles.explicacioAnimacio}>
        Dictionary attacks are like bees. They will attack you if you take the wrong things with you.
      </Text>

      <Image
        source={imagenActual}
        style={[styles.imagenActual,{ width: 200, height: 200, position:'absolute',bottom:100,left:(SCREEN_W-200)/2, zIndex:4}]}
      />

      {/* Abejas animadas */}
      <Animated.Image
        source={require('./bee.png')}
        style={[styles.bee, { transform: [{ translateX: transX }, { translateY: transY }] ,}]}
      />
      <Animated.Image
        source={require('./bee.png')}
        style={[styles.bee, styles.beeFlipped, {right:280, transform: [{ translateX: transX }, { translateY: transY },{ scaleX: -1 }] }]}
      />
      <Animated.Image
        source={require('./bee.png')}
        style={[styles.beeLower, styles.beeFlipped, { right:280, transform: [{ translateX: transX }, { translateY: transY },{ scaleX: -1 }] }]}
      />
      <Animated.Image
        source={require('./bee.png')}
        style={[styles.beeLower, { transform: [{ translateX: transX }, { translateY: transY }] }]}
      />

      {/* Cuadro con nombre y botón */}
      <View style={[styles.cuadrado, { zIndex: 10 }]}>  
        <View style={styles.nom}>
          <Text  style={{ color: 'white', padding: 7 }}>Jaume</Text>
        </View>
        <TouchableOpacity style={styles.boton} onPress={toggleVibration}>
          <Text style={[styles.butoCorregir,{color:'white'}]}>CHANGE ITEM</Text>
        </TouchableOpacity>
      </View>

      {/* Cuadro inferior de mensaje */}
      <View style={[styles.cuadrado, styles.bottomCuadrado]}>  
        <Text style={styles.textosg}>Hola Bona TArda</Text>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.FonsDark0,
  },
  textTrueOrFalse:{
    color:'white',
    fontFamily:'Rubik-Black',
    fontSize:18,
  }, 
  bottomCuadrado:{
  backgroundColor: '#6a9fe6',
  bottom:12
}
,
  explicacioAnimacio:{
    fontFamily:'Rubik-Black',
    color:'white',
    fontSize:24,
    width:SCREEN_W*0.8,
    position:'absolute',
    top:SCREEN_H*0.15,

    textAlign:'center',
  },
    bee: {
    width: 50,
    height: 50,
    position: 'absolute',
    bottom: 270,
    left: 280,
    zIndex: 4,
  },
  beeLower: {
    bottom: 170,
        width: 50,
         left: 280,
    height: 50,
    position: 'absolute',
  },
  beeFlipped: {
    right: 280,
    left: null,
        width: 50,
    height: 50,
    position: 'absolute',
    transform: [{ scaleX: -1 }],
  },
  butoCorregir:{
    color: 'white',
    width:'100%', 
    letterSpacing:-0.4,
    textAlign:'center',
    marginTop:10,
    fontFamily: 'Rubik-Black',
    fontSize: 16,
    

  },
  nom:{
    backgroundColor: '#3177c8ff',
    borderRadius:20,
    position:'absolute',
    left:50,
    top:-20,
  },
  botonTrueFalse:{
   justifyContent:'center',
   alignItems:'center',
   flexDirection:'column',
   backgroundColor:'red',
   marginHorizontal:20,
   width:'40%',
   borderRadius:8,
   height:'90%',

    
  },
  valorscenter:{
    width:SCREEN_W,
 
    height:400,
    alignContent:'center',
  },
  stats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop:30,
  },

  /* Cada estadística individual */
  statItem: {
    flex: 1,

    alignItems: 'center',
  },

  /* Línea divisoria a la izquierda (imitando border‑left en CSS) */
  withBorder: {
    borderLeftWidth: 1,
    borderColor: '#ddd',
  },

  /* Valor numérico (peso/altura) */
  statValue: {
    fontWeight: '700',
    color:'white',
  },

  /* Etiqueta descriptiva */
  statLabel: {
    fontSize: 12,
    color: '#666',
  },

  /* Chips de tipo (Fuego, Agua, etc.) */
  typeTag: {
    paddingVertical: 2,
    paddingHorizontal: 6,
    borderRadius: 6,
    backgroundColor: '#ff7043',
    color: '#fff',
    fontWeight: '600',
    fontSize: 12,
    textTransform: 'uppercase',
  },
  presentacioatac:{
    backgroundColor:'#000c27ff',
    width:'100%',
    height:SCREEN_H-200,
    marginTop:200,
    borderTopLeftRadius:150, borderTopRightRadius:150,
     
  },
  abella:{
    color:'white',
 
    marginTop:50,
    textAlign:'center',
    fontSize:20,
    letterSpacing:-1,
    width:SCREEN_W,
    fontFamily:'Rubik-Bold'
  },
  hpBar:{
  
 
    backgroundColor:'#e0e0e0',
    left:90,
    borderRadius:8,
    height:8,
    margin:8,
    width:180,
 
  },
    hpFill:{
      display:'block',
      backgroundColor:'#51c451',
      height:'100%',
      borderRadius:10,
   
     
      fontSize:40,
      width:'100%',
      color:'red',
    },
    hpText:{
      fontFamily:'Rubik-Bold',
      top:10,
      right:0,
      height:40,
      fontSize:12,
      width:'100%',
      textAlign:'center',
      color:'white',
    },
  fonsblanc:{
    flex:1,
    backgroundColor:'#d6e6db',
    width:'100%',
    height:'100%'
  },
  introduccio:{
    color:'#eaeaeaff',
    fontFamily:'Rubik-Italic',

    marginBottom:9,
    textAlign:'center',
    fontSize:16,
    width:'80%',

  },
  textosg:{
    paddingLeft:20,
    fontSize:16,
    color:'#e2e8f0',
    fontFamily:'Rubik-Black',
    
  },
  quote:{
    fontFamily:'Rubik-BlackBo', 
    color:'white',
    letterSpacing:-1.3,
    textAlign:'center',
    width:'100%',
    fontSize:29,

    height:40,
  },
  subtitol:{
    fontFamily:'Rubik-Bold', 
    color:'white',
    letterSpacing:-1,
    textAlign:'center',
    fontSize:35,
    position:'absolute',
    bottom:190,
    width:'90%',
    height:60
  },
  cuadrado:{
    width:SCREEN_W-32,
    left: 16,
    position:'absolute',
    bottom: 16,
    backgroundColor: '#ffffffff', // Simula un fondo translúcido
    borderColor: '#ccc', // Puedes reemplazarlo con una variable si usas un sistema de theming
    flexDirection:'row',
    borderRadius: 16,
    paddingHorizontal: 18,
    paddingVertical: 16,
    minHeight: 96,
       
  },
  titulo: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
});

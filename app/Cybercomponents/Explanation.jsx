
import React, { useRef, useState, useMemo, useEffect, } from 'react';
import { useFonts } from 'expo-font';
import { View, Text, StyleSheet, Image, Dimensions, Animated, Touchable, TouchableOpacity } from 'react-native';
const { width: SCREEN_W, height: SCREEN_H } = Dimensions.get('window');
const MiComponente = () => {
  const transX = useRef(new Animated.Value(0)).current;
  const transY = useRef(new Animated.Value(0)).current;
  const vibration = useRef(null);  
  const [imagenActual, setImagenActual] = useState(require('./llapis.png'));
  const [fontsLoaded] = useFonts({
        'Rubik-Bold': require('../../Lato,Rubik/Rubik/static/Rubik-Medium.ttf'),
        'Rubik-BlackBo': require('../../Lato,Rubik/Rubik/static/Rubik-Black.ttf'),
        'Rubik-Italic': require('../../Lato,Rubik/Rubik/static/Rubik-MediumItalic.ttf'),
        'Merriweather': require('../../Lato,Rubik/Merriweather/static/Merriweather_24pt-BoldItalic.ttf'),
        'abril': require('../../Lato,Rubik/AbrilFatface-Regular.ttf'),
      });
  const startVibration = () => {
    // Detén la animación previa si existía
    vibration.current?.stop();
    const amplitude = 3;      // px de recorrido (ajusta libremente)
    const dur = 60;           // ms cada “sacudida”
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
    startVibration();
  }
};
  useEffect(() => {
    startVibration();               // auto-start al montar
    return () => vibration.current?.stop(); // limpia al desmontar
  }, []);
  
  return (
    <View style={styles.contenedor}>
       {/*<View style={[styles.cuadrado,{zIndex:10, justifyContent:'center'}]}>
            <TouchableOpacity style={styles.botonTrueFalse} onPress={toggleVibration} ><Text style={styles.textTrueOrFalse}>TRUE</Text></TouchableOpacity>   
            <TouchableOpacity style={styles.botonTrueFalse} onPress={toggleVibration} ><Text style={styles.textTrueOrFalse}>FALSE</Text></TouchableOpacity>   
        </View>
        <View style={[styles.cuadrado,{bottom:12, backgroundColor:'#182438ff', zIndex:2}]}>
          <Text style={styles.textosg}>Hola Bona TArda</Text>
        </View>*/}
      {/** 
      <Text style={styles.explicacioAnimacio}>Dictionary attacks are like bees. They will attack you if you take the wrong things with you.</Text>
       <Image
              source={imagenActual}
              style={{ width: 200, height: 200, position:'absolute',bottom:100,left:(SCREEN_W-200)/2, zIndex:4}}
            />
       <Animated.Image
              source={require("./bee.png")}
              style={{ width: 50, height: 50, position:'absolute',bottom:270,left:280, zIndex:4,   transform: [{ translateX: transX }, { translateY: transY }]  ,}}
            />
       <Animated.Image
              source={require("./bee.png")}
              style={{ width: 50, height: 50, position:'absolute',bottom:270,right:280, zIndex:4,   transform: [{ translateX: transX }, { translateY: transY }, {scaleX:-1}]  ,}}
            />
       <Animated.Image
              source={require("./bee.png")}
              style={{ width: 50, height: 50, position:'absolute',bottom:170,right:280, zIndex:4,   transform: [{ translateX: transX }, { translateY: transY }, {scaleX:-1}]  ,}}
            />
        <Animated.Image
              source={require("./bee.png")}
              style={{ width: 50, height: 50, position:'absolute',bottom:170,left:280, zIndex:4,   transform: [{ translateX: transX }, { translateY: transY }]  ,}}
            />
        <View style={[styles.cuadrado,{zIndex:10}]}>
           <View style={[styles.nom]}><Text style={{color:'white', padding:7}}>Jaume</Text></View>
           <TouchableOpacity style={styles.boton} onPress={toggleVibration} ><Text style={styles.butoCorregir}>CHANGE ITEM</Text></TouchableOpacity>   
        </View>
        <View style={[styles.cuadrado,{bottom:12, backgroundColor:'#182438ff', zIndex:2}]}>
          <Text style={styles.textosg}>Hola Bona TArda</Text>
          
        </View>*/}
      
 
    <View style={styles.fonsblanc}>
      <View style={styles.presentacioatac}>
        <View></View>
        <View style={[{  position:'absolute',  left:0,bottom:120,
        }]}>
            <Image
              source={require("./ejemplo1.png")}
              style={{ width: 160, height: 160, position:'absolute',bottom:50,left:-0, zIndex:4}}
            />
          <View style={styles.valorscenter}>
            <Image
              source={require("./bee.png")}
              style={{ width: 180, height: 180, position:'absolute',bottom:350, left:110, zIndex:4}}
            />
            <Text style={styles.abella}>Ataque por diccionario</Text>
            <View style={styles.hpBar}>
              <View style={styles.hpFill}></View>
              <Text style={styles.hpText}>90p</Text>
            </View>
            <View style={styles.stats}>
              <View style={[styles.statItem, styles.withBorder]}>
                <Text style={styles.statValue}>6.19 kg</Text>
                <Text style={styles.statLabel}>Peso</Text>
              </View>
              <View style={[styles.statItem, styles.withBorder]}>
                <Text style={styles.typeTag}>PASSWORDS</Text>
              </View>
              <View style={[styles.statItem, styles.withBorder]}>
                <Text style={styles.statValue}>0.53 m</Text>
                <Text style={styles.statLabel}>Altura</Text>
              </View>
           </View>
          </View>
            <View ></View>
        </View>
        <View style={[styles.cuadrado,{zIndex:10}]}>
          <View style={[styles.nom]}><Text style={{color:'white', padding:7}}>Jaume</Text></View>
          <Text style={styles.textosg}>The dictionary attacks the hacker uses a software that, similarly to brute force, tries a large variety of password. However, this types uses a combination of likely words that have been recolected by social engineering.</Text>
        </View>
        <View style={[styles.cuadrado,{bottom:12, backgroundColor:'#182438ff', zIndex:2}]}>
          <Text style={styles.textosg}>Hola Bona TArda</Text>
          
        </View>
      </View>
    </View>
        {/** 
          <Text style={styles.introduccio}>No se trata de "pegar y esperar likes"</Text>
          <Text style={[styles.quote,{color:'white', }]}>SE TRATA DE <Text style={{backgroundColor:'#cb9fff', color:'#7e3acbff', borderRadius:10,}}> PLANIFICAR,</Text></Text>
          <Text style={[styles.quote,{color:'white'}]}>ENTENDER TU OBJETIVO </Text>
          <Text style={[styles.quote,{color:'white'}]}>Y ENCONTRAR AL PERFIL</Text>
           <Text style={[styles.quote,{color:'white'}]}>IDEAL</Text>
          <Text style={[styles.subtitol,{color:'white',fontFamily:'abril'}]}></Text>
            <Image
        source={require("./noiApuntaAdalt.png")}
        style={{ width: 260, height: 240, position:'absolute',bottom:0,left:50, zIndex:4}}
      />
       */}
    </View>
  );
};

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000c27ff',
  },
  textTrueOrFalse:{
    color:'white',
    fontFamily:'Rubik-Black',
    fontSize:18,
  },
  explicacioAnimacio:{
    fontFamily:'Rubik-Black',
    color:'white',
    fontSize:24,
    width:SCREEN_W*0.8,
    position:'absolute',
    top:SCREEN_H*0.15,

    textAlign:'center',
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
    backgroundColor: '#215692', // Simula un fondo translúcido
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

export default MiComponente;

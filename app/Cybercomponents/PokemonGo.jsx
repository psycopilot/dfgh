import React from 'react';
import { View, Text, Image, StyleSheet, Dimensions } from 'react-native';
import Colors from "../colors";
const { width: SCREEN_W, height: SCREEN_H } = Dimensions.get('window');
/**
 * DictionaryAttackView
 * 
 * A React Native component that presents a dictionary attack illustration with stats and descriptions.
 * This functional component uses traditional StyleSheet-based styling while adopting modern React practices.
 */
const DictionaryAttackView = () => {
  return (
    <View style={styles.fonsblanc}>
      <View style={styles.presentacioatac}>
        <View />
        <View style={{ position: 'absolute', left: 0, bottom: 120 }}>
          <Image
            source={require('./ejemplo1.png')}
            style={{ width: 160, height: 160, position: 'absolute', bottom: 40, left: 0, zIndex: 4 }}
          />
          <View style={styles.valorscenter}>
            <Image
              source={require('./bee.png')}
              style={{ width: 180, height: 180, position: 'absolute', bottom: 350, left: 110, zIndex: 4 }}
            />
            <Text style={styles.abella}>Dictionary attacks</Text>
            <View style={styles.hpBar}>
              <View style={styles.hpFill} />
              <Text style={styles.hpText}>90p</Text>
            </View>
            <View style={styles.stats}>
              <View style={[styles.statItem, styles.withBorder]}>
                <Text style={styles.statValue}>6.19 kg</Text>
                <Text style={styles.statLabel}>Weight</Text>
              </View>
              <View style={[styles.statItem, styles.withBorder]}>
                <Text style={styles.typeTag}>DANGEROUS</Text>
              </View>
              <View style={[styles.statItem, styles.withBorder]}>
                <Text style={styles.statValue}>0.53 m</Text>
                <Text style={styles.statLabel}>Height</Text>
              </View>
            </View>
          </View>
          <View />
        </View>
        <View style={[styles.cuadrado, { zIndex: 10 }]}>
          <View style={styles.nom}>
            <Text style={{ color: 'white', padding: 7 }}>Jaume</Text>
          </View>
          <Text style={styles.textosg}>
            The dictionary attack uses software that, similarly to brute force, tries a wide variety of passwords.
            However, this type uses a combination of likely words collected via social engineering.
          </Text>
        </View>
        <View style={[styles.cuadrado, { bottom: 12, backgroundColor: '#6a9fe6', zIndex: 2 }]}>  
          <Text style={styles.textosg}>Hola Bona TArda</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor:Colors.FonsDark0,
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
    backgroundColor: '#ff565eff',
    color: '#fff',
    fontWeight: '600',
    fontSize: 12,
    textTransform: 'uppercase',
  },
  presentacioatac:{
    backgroundColor:Colors.FonsDark0,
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
      backgroundColor:'#6fc96a',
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
    color:'#6a9fe6',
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
export default DictionaryAttackView;

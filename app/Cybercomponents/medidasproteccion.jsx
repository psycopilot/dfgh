import React, { memo } from "react";
import { View, Text, Image, StyleSheet, Dimensions } from "react-native";
import Colors from "../colors";
const { width: SCREEN_W, height: SCREEN_H } = Dimensions.get('window');
/**
 * HeroMensaje
 * Componente de cabecera con textos y una imagen posicionada al fondo.
 *
 * Props:
 * - imageSource: fuente de la imagen (require(...) o { uri })
 * - containerStyle: estilos extra para el contenedor
 * - textColor: color base de los textos (por defecto "white")
 */
const HeroMensaje = ({
  imageSource,
  containerStyle,
  textColor = "white",
}) => {
  return (
    <View style={[styles.container, containerStyle]}>
          <Text style={styles.introduccio}>Protecting yourself it's not easy</Text>
          <Text style={[styles.quote,{color:'white', fontSize:27 }]}><Text style={{fontSize:29}}>PROTECTING YOURSELF IS</Text><Text style={{backgroundColor:Colors.Accent[0], color:Colors.Ombra[0], borderRadius:10,}}> CREATING</Text> LONG AND COMPLEX PASSWORDS</Text>
          <Text style={[styles.quote,{color:'white'}]}><Text style={{backgroundColor:Colors.Accent[1], color:Colors.Ombra[1], borderRadius:10,}}> AVOIDING</Text> OBVIOUS PASSWORDS</Text>
          <Text style={[styles.quote,{color:'white'}]}><Text style={{backgroundColor:Colors.Accent[2], color:Colors.Ombra[2], borderRadius:10,}}> TURNING</Text> ON TWO-FACTOR AUTHENTICATION (2FA)</Text>
          <Text style={[styles.quote,{color:'white'}]}><Text style={{backgroundColor:Colors.Accent[3], color:Colors.Ombra[3], borderRadius:10,}}> USING</Text> A PASSWORD MANAGER</Text>
          <Text style={[styles.subtitol,{color:'white',fontFamily:'abril'}]}></Text>

    
        <Image
          source={require('./noiApuntaAdalt.png')}
          accessibilityLabel="Ilustración decorativa"
          style={{ width: 560, height: 340, position:'absolute',bottom:-50,right:-91, zIndex:4}}
          resizeMode="contain"
        />
     
    </View>
  );
};
export default memo(HeroMensaje);
const styles = StyleSheet.create({
    container:{
        backgroundColor:Colors.FonsDark0,
        height:'100%',
    },
    introduccio:{
        color:'#eaeaeaff',
        fontFamily:'Rubik-Italic',
        marginBottom:0,
        textAlign:'center',
        marginTop:120,
        fontSize:16,
        width:SCREEN_W,
        marginBottom:10,
  },
  image:{

  },
    quote:{
        fontFamily:'Rubik-BlackBo', 
        color:'white',
        letterSpacing:-1.3,
        textAlign:'center',
        width:'95%',
        marginLeft:'2.5%',
        fontSize:26,
        marginTop:-10,
        
      
  },
});

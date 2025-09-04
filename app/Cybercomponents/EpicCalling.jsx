import React, { useState, useEffect, useRef } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Animated,
  Image,
  Dimensions,
  TextInput,
  Easing
} from 'react-native';
import Combobox from "./sliderIdioma";
import Colors from "../colors";
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import Fontisto from '@expo/vector-icons/Fontisto';
import Entypo from '@expo/vector-icons/Entypo';
const { width: SCREEN_W, height: SCREEN_H } = Dimensions.get('window');
import { BarChart } from 'react-native-chart-kit';
const initialIndex = 0;
const DEBUG = true;
const frameworks = [
  { value: "next.js", label: "Català" },
  { value: "sveltekit", label: "Español" },
  { value: "nuxt.js", label: "English" },
];
export default function App({changeOpacity}) {
    const [value, setValue] = useState(null);
    const current = useRef(0);
    const data = {
                labels: ['Netherlands', 'Cibercrime', 'Saudi Arabia', 'Poland'],
                datasets: [
                {
                    data: [1270, 1200, 1080, 900],
                },
                ],
            };
   const informacioEpicCalling =[1,2,3,4];
const [visible, setVisible] = useState(true); // Estado visible o no
   const animation = useRef(new Animated.Value(0)).current;
  const [width, setWidth] = useState(0);
  const [currentIndex, setCurrentIndex] = useState(informacioEpicCalling.length ? initialIndex % informacioEpicCalling.length : 0);
  const [incomingIndex, setIncomingIndex] = useState(1);
  const [animating, setAnimating] = useState(false);
// Duración (ms) de cada transición completa (salida + entrada simultáneas)
    const DURATION = 1050;
  const currentX = useRef(new Animated.Value(+1)).current;
  const nextX = useRef(new Animated.Value(+1)).current;
  const ultimsX = useRef(new Animated.Value(+1)).current;
useEffect(() => {
    console.log("addlistener");
    const id = nextX.addListener(({ value }) => { current.current = value; });
    return () => nextX.removeListener(id);
  }, [nextX]);

useEffect(() => {
    if (!DEBUG) return;
    console.log('[SlideText] width:', width);
    console.log('[SlideText] currentIndex:', currentIndex);
    console.log('[SlideText] incomingIndex:', incomingIndex);
    console.log('[SlideText] animating:', animating);
  }, [width, currentIndex, incomingIndex, animating]);

  // ----------------------------------------------------------------------------
  // Suscripción a Animated.Value: log contínuo de currentX/nextX durante animación
  // (puede ser verboso; útil solo en debugging)
  // ----------------------------------------------------------------------------
 

  const onLayout = (e) => {
    const w = e.nativeEvent.layout.width;
    if (w !== width) setWidth(w);
  };
 const goNext = () => {
    console.log("ha executat",current.current);

    const next = (currentIndex + 1) % data.length;
    setIncomingIndex(prev => prev + 1);

     console.log("current.current",current.current)
    Animated.parallel([
      Animated.timing(currentX, {
        toValue: current.current -width,
        duration: DURATION,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
        Animated.timing(nextX, {
        toValue: current.current-width,
        duration: DURATION,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
     
      Animated.timing(ultimsX, {
        toValue: current.current +16,
        duration: DURATION,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start(() => {
      
    });
  };
  return (
    <SafeAreaView style={styles.safe}>
   
    {visible ? (
     <View>
        <View style={{width: SCREEN_W, height: SCREEN_H, position: 'absolute', zIndex: 1000, opacity: 0.3, backgroundColor: Colors.FonsDark0}} >

        </View>
        <Animated.View style={[styles.card]}  onLayout={onLayout}> 
          <View style={{ flexDirection: 'row', width:'100%'}}>
            <Animated.View style={[styles.layer, {width:'100%',justifyContent:'flex-end', flexDirection: 'column', alignItems: 'center' ,height:620, transform: [{ translateX: nextX }] }]}> 
                    <View style={styles.WrongpopupIconBg}>
                    <Fontisto style={styles.mundoIcono} name="world" size={120} color="white" />
                            </View>
                        <Text style={[styles.popupContentTitle]}> Write your name
                        </Text>
                        <Text style={[styles.popupContentSubTitle]}> First step of your journey
                        </Text>
                        
                        <TextInput placeholder="Biel Salas" style={styles.textEntrada}         placeholderTextColor="#576470ff"/>
                        <TouchableOpacity style={styles.navItem} onPress={() => goNext()}>
                            <Text style={{color:'white', textAlign:'center', fontFamily:'Rubik-Bold'}}>Done</Text>
                        </TouchableOpacity>
            </Animated.View>
            <Animated.View style={[styles.layer, {width:'100%',justifyContent:'flex-end', flexDirection: 'column', alignItems: 'center' ,height:620, transform: [{ translateX: nextX }] }]}> 
                    <View style={[styles.WrongpopupIconBg,{flexDirection:'column', justifyContent:'center'}]}>
                      <View style={[styles.salutacio,{marginLeft:60}]}>
                        <MaterialIcons name="waving-hand" size={72} color="white" />
                      </View>
                    </View>
                    <Text style={[styles.popupContentTitle]}>Welcome to HackTheHack! 
                    </Text>
                    <Text style={[styles.popupContentSubTitle]}>Nowadays, cibersecurity is becoming a more important subject and we need to learn how to protect us.
                    </Text>
                    <TouchableOpacity style={styles.navItem} onPress={() => goNext()}>
                        <Text style={{color:'white', textAlign:'center', fontFamily:'Rubik-Bold'}}>Explain me More</Text>
                    </TouchableOpacity>
            </Animated.View>
            <Animated.View style={[{width:'100%',justifyContent:'flex-end', flexDirection: 'column', alignItems: 'center' , height:620,transform: [{ translateX: currentX },]}]}>
                    <View style={styles.WrongpopupIconBg}>
                        <BarChart
                            data={data}
                            width={SCREEN_W - 64} // deja algo de margen
                            height={260}
                            fromZero={true}
                            showValuesOnTopOfBars={true}
                            withInnerLines={false}         // quita las líneas horizontales internas
                            withOuterLines={false}         // quita posibles bordes externos
                            chartConfig={{
                            backgroundGradientFrom: '#1e1e25',
                            backgroundGradientTo: '#1e1e25',
                            decimalPlaces: 0, // sin decimales
                            color: (opacity = 1) => `rgba(255, 255, 255, ${1})`, // color de las barras
                            labelColor: (opacity = 1) => `rgba(255,255,255, ${1})`,
                            style: {
                            borderRadius: 12,
                            },
                            propsForLabels: {
      
                            },
                            propsForBackgroundLines: {
                            strokeDasharray: '', // líneas de fondo sólidas
                            },
                        }}
                        style={{
                            marginVertical: 12,
                            borderRadius: 12,
                            marginRight:40,
                        }}
                        verticalLabelRotation={0}
                        />
                            </View>
                        <Text style={[styles.popupContentTitle]}> Cybercrime’s $1.2 Trillion costs in 2025 vs. Countries GDP
                        </Text>
                        <Text style={[styles.popupContentSubTitle]}>According to Cyber defense magazine, cybercrime costs globally is bigger than some leading economies. All that money could be spend in a better education or healthcare for everyone.
                        </Text>
                        
                        <TouchableOpacity style={styles.navItem} onPress={() => goNext()}>
                            <Text style={{color:'white', textAlign:'center', fontFamily:'Rubik-Bold'}}>Really?</Text>
                        </TouchableOpacity>
            </Animated.View>
            <Animated.View style={[{width:'100%',justifyContent:'flex-end', flexDirection: 'column', alignItems: 'center' , height:620,transform: [{ translateX: currentX },]}]}>
                    <View style={styles.WrongpopupIconBg}>
                         <Image
                          source={require("./pointing.png")}
                          style={{ width: 300, height: 300, position:'absolute',left:10,bottom:5, zIndex:4}}
                         />
                            </View>
                        <Text style={[styles.popupContentTitle]}> They are coming for you
                        </Text>
                        <Text style={[styles.popupContentSubTitle]}>That's the reason why you should learn all the different cyberattack, and how to protect you
                        </Text>
                        <TouchableOpacity style={styles.navItem} onPress={() => goNext()}>
                            <Text style={{color:'white', textAlign:'center', fontFamily:'Rubik-Bold'}}>Why does it matter?</Text>
                        </TouchableOpacity>
            </Animated.View>
            <Animated.View style={[{width:'100%',justifyContent:'flex-end', flexDirection: 'column', alignItems: 'center' , height:620,transform: [{ translateX: currentX },]}]}>
                        <Text style={[styles.popupContentTitle,{fontSize:30}]}> Do you want to start learning?
                        </Text>
                        <Text style={[styles.popupContentSubTitle]}>
                        </Text>
                        <TouchableOpacity style={[styles.navItem,{marginBottom:192}]} onPress={() =>{changeOpacity(); setVisible();}}>
                            <Text style={{color:'white', textAlign:'center', fontFamily:'Rubik-Bold'}}>Yes!</Text>
                        </TouchableOpacity>
            </Animated.View>           
         </View>
        </Animated.View>
        </View>
        ): null
    }  
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    position:'absolute',
    zIndex:1002,

    width:SCREEN_W,
    height:SCREEN_H,

  },
  textEntrada:{
     minHeight: 30,
    paddingHorizontal: 22, 
    textAlign:'center',
   backgroundColor: 'rgba(255, 255, 255, .08)', 
   color: '#e8e8f0', 
   width:220,
    borderRadius: 12,

    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  salutacio:{
        backgroundColor:Colors.vermellClar,
        width:200,
        height:200,
        borderRadius:100,

                           // ocupa todo el espacio disponible
    justifyContent: 'center',    // centra verticalmente
    alignItems: 'center',        
  },
   card: {
    width: 340,
     justifyContent: "center",
     opacity: 2,
    overflow: "hidden",
    backgroundColor: Colors.FonsDark1,
    borderRadius: 18,
    zIndex:100000,
    flexDirection: 'row',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 24,
    height:620,
    marginHorizontal:10,
    elevation: 10,

  },
  mundoIcono:{
    marginTop:150,
  },
   WrongpopupIconBg: {

    borderRadius: 12,
    textAlign:'center',
    flexDirection:'row',
    alignContent:'center',
    justifyContent:'center',
    width:'100%',
    height:'47%',
    marginTop:10,
    marginBottom:0,
  },
  popupContentTitle: {
    fontSize: 20,
    letterSpacing:-1.1,
    fontFamily:'Rubik-Black',
    color: '#ffffff',
    marginBottom: 6,
    textAlign:'center',
  },
  popupContentSubTitle: {
    fontSize: 14,
    letterSpacing:-1.1,
    fontFamily:'Rubik-Bold',
    color: '#c5dadeff',
    marginBottom: 8,
    width:'80%',
    textAlign:'center',
  },
  navItem:{
    backgroundColor:Colors.vermellClar,
    width:'90%',
    borderRadius:5,
    marginTop:16,
    marginBottom:64,
    paddingVertical:9,
  },
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
    margin: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  titulo: {
    fontSize: 22,
    fontWeight: '600',
    marginBottom: 12,
  },
  valor: {
    fontSize: 48,
    fontWeight: '700',
    marginBottom: 24,
  },
  wrapper:{
    width:'100%',
    translateX: 0,
  },

  botonesWrapper: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
    gap: 12, // en caso de que la versión no lo soporte, el marginRight en el botón hace el espacio
  },
  boton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  incrementar: {
    backgroundColor: '#2563eb',
    marginRight: 8,
  },
  resetear: {
    backgroundColor: '#6b7280',
  },
  textoBoton: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
});

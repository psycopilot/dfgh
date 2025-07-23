import React, { useState, useRef, useMemo, useEffect} from 'react';
import { View, Text, TextInput, ScrollView, TouchableOpacity, StyleSheet, Image, Animated, Dimensions } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import AntDesign from '@expo/vector-icons/AntDesign';
import { useRouter } from 'expo-router';
import { useFonts } from 'expo-font';
import Constants from "expo-constants";
import soundFile from '../audio/e.mp3';
import { Audio } from 'expo-av';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import Ionicons from '@expo/vector-icons/Ionicons';
const { width, height } = Dimensions.get('window');
let ombra =['#654092','#B48E02','#6996AC',"#B36E47"];
let lila = ['#cb9fff',"#fede67","#94d9fb","#fd9a63"];
import useOpacityAnimation from './respira';
let alturaslide = 0.5;
let alturatito= 100;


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

const CybersecurityPresentation = ({slideos,estic,surt,final,acciofinal}) => {
  //Estic és la variable diapositiva que indica en quina diapositiva estic c
  console.log("estic al butó número següent que és aquesta diapositiva"+estic);
  const [sound, setSound] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  
  const soundFiles = [
    require('../audio/1.mp3'),
    require('../audio/2.mp3'),
    require('../audio/3.mp3'),
    require('../audio/4.mp3'),
    require('../audio/5.mp3'),
    require('../audio/6.mp3'),
    require('../audio/7.mp3'),  
    require('../audio/8.mp3'),  
    require('../audio/9.mp3'),  
    require('../audio/10.mp3'),  
    // Add more sound files as needed
  ];
  useEffect(() => {
    // Cleanup sound on unmount

    return () => {
      if (sound) {
        sound.unloadAsync();
      }
    };
  }, [sound]);
  useEffect(() => {
    // Function to fetch data
    const intervalo = 3800;

    // Variable para llevar el control de qué función ejecutar
    let ejecutarFuncion1 = true;
    
    // Usar setInterval para alternar entre las dos funciones
    const intervaloID = setInterval(() => {
        if (ejecutarFuncion1) {
            handleModal3();
        } else {
            handleModal3baixa();
        }
        // Alternar entre las dos funciones
        ejecutarFuncion1 = !ejecutarFuncion1;
    }, intervalo);
  }, []); 
  async function playSound(aud) {
    // Ensure that the play is triggered by a user interaction on the web
    const { sound: newSound } = await Audio.Sound.createAsync(soundFiles[aud]);
    setSound(newSound);
    await newSound.playAsync();
    setIsPlaying(true);
  }

  async function stopSound() {
    if (sound) {
      await sound.stopAsync();
      setIsPlaying(false);
    }
  }

  const greet = function() {
    surt();

  };
  const finaltreu = function() {
    acciofinal();
    setCurrentSlide(0);
  };
  let holas = "<Text>mmm</Text>";
  let slides = Object.values(slideos);
 
  const dolentatop = useRef(new Animated.Value(0)).current;
  const bonatop = useRef(new Animated.Value(0)).current;
  const finaltopbreath = useRef(new Animated.Value(0)).current;
  console.log("reincia");

  const router = useRouter();

  const [selectedAnswer, setSelectedAnswer] = useState('');
  const [showResult, setShowResult] = useState(false);

  const [currentSlide, setCurrentSlide] = useState(0);

  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isModalVisible2, setIsModalVisible2] = useState(false);
  const [isModalVisible3, setIsModalVisible3] = useState(false);
  const [isPressed, setIsPressed] = useState(-1);

  const manejarAsyncStorage = async () => {
    try {
      const valorActual = await AsyncStorage.getItem('hello');
    
      if (valorActual === null) {
        await AsyncStorage.setItem('diet', '6');
        console.log('Valor establecido a 0');
      } else {
        console.log("no es null" + valorActual);
      }
    } catch (error) {
      console.error('Error al acceder a AsyncStorage:', error);
    }
  };

  const handleModal = () => {
    setIsModalVisible(!isModalVisible);
    Animated.timing(dolentatop, {
      toValue: height*(alturaslide+0.09) ,
      duration: 600,
      useNativeDriver: true,
    }).start();
  };

  const handleModal2 = () => {
    setIsModalVisible2(!isModalVisible2);
    Animated.timing(bonatop, {
      toValue: height*(alturaslide),
      duration: 600,
      useNativeDriver: true,
    }).start();
  };

  const handleModal3 = () => {
    console.log("handlemodal3");
    Animated.timing(finaltopbreath, {
      toValue: 200,
      duration: 1200,
      useNativeDriver: true,
    }).start();
    setIsModalVisible3(!isModalVisible3);
  };

  const handleModal3baixa = () => {
  console.log("handlemodal3baixa");
    Animated.timing(finaltopbreath, {
      toValue: 0,
      duration: 1000,
      useNativeDriver: true,
    }).start();
    setIsModalVisible3(!isModalVisible3);
  };
  
  const changeSlide = (direction) => {
    
    if (direction === -1 && currentSlide === 0) return;
    if (direction === 1 && currentSlide === slides.length-1) return;
    
    let newSlide = (currentSlide + direction + slides.length) % slides.length;
  
    setIsPressed("c");
    setCurrentSlide(newSlide);
  };
  const routerdiary = () => {
      router.push("/diary");
  };
  const checkAnswer = (index) => {
    const isCorrect = isPressed === slides[currentSlide].resposta;
    
    setShowResult(true);
  
    if (isCorrect) {
      Animated.timing(bonatop, {
        toValue: -height * alturaslide,
        duration: 600,
        useNativeDriver: true,
      }).start();
    } else {
      handleModal();
      Animated.timing(dolentatop, {
        toValue: -height * alturaslide,
        duration: 600,
        useNativeDriver: true,
      }).start();
    }
  };
  
  const handleAnswerChange = (answer) => {
    if (answer !== isPressed) {
      setIsPressed(answer);
      setSelectedAnswer(answer);
      setShowResult(true);
    }
  };

  const renderSlide = (slide, index) => {
    const isActive = index === currentSlide;
  
    // Determine if the slide is adjacent to the current slide
    const isAdjacent = Math.abs(index - currentSlide) <= 1 || 
                       (index === 0 && currentSlide === slides.length - 1) || 
                       (index === slides.length - 1 && currentSlide === 0);
  
    // Early return if the slide is not adjacent or active
    if (!isAdjacent) return null;
  
    // Precompute styles and conditions
    const backgroundColor = slideColors[index % slideColors.length];
    const lilaColor = lila[index % lila.length];
    const ombraColor = ombra[index % ombra.length];
    const displayStyle = { display: isActive ? 'flex' : 'none' };
    const contentStyles = [
      styles.slide,
      { backgroundColor },
      displayStyle,
      { height: height + Constants.statusBarHeight },
      { width },
    ];

  
    return (
      <ScrollView
        key={index}
        style={contentStyles}
        contentContainerStyle={styles.slideContent}
      >
        <View style={styles.contentor}>
          <LevelBar
            label="hola"
            value={((currentSlide + 1) / slides.length) * 100}
            color="red"
          />
          
          {Array.isArray(slide.content) ? (
            <View style={styles.preguntes}>
              {slide.content.map((item, idx) => {
                const isCurrentPressed = isPressed === idx;
                return (
                  <View key={idx}>
                    <TouchableOpacity
                      style={[
                        styles.touchable,
                        isCurrentPressed ? styles.pressed : { backgroundColor: lilaColor },
                        isCurrentPressed && { backgroundColor: ombraColor },
                      ]}
                      onPress={() => handleAnswerChange(idx)}
                    >
                      <Text style={styles.optionText}>{item}</Text>
                    </TouchableOpacity>
                    {/* Ombra buto preguntes */}
                    <TouchableOpacity
                      style={[
                        styles.touchable,
                        { position: 'absolute', top: 13, backgroundColor: ombraColor, zIndex: -1 },
                      ]}
                    >
                      <Text style={[{ color: ombraColor }, styles.optionText]}>{item}</Text>
                    </TouchableOpacity>
                  </View>
                );
              })}
              <View style={[{ position: 'relative' }, slide.content.every(item => item.length > 30) ? { marginTop: 3 } : { marginTop: 40 }]}>
                <TouchableOpacity
                  style={[styles.helloTouchable, { marginTop: 0 }]}
                  onPress={() => checkAnswer(index)}
                >
                  <Text style={[styles.optionText, { textAlign: 'center' }]}>Corregir</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.helloTouchable, { position: 'absolute', marginTop: 3, backgroundColor: '#3CB44C', zIndex: -1 }]}
                >
                  <Text style={[styles.optionText, { textAlign: 'center' }]}>Corregir</Text>
                </TouchableOpacity>
              </View>
            </View>
          ) : (
            <View style={{alignItems:'center'}} >
              <Text style={[styles.text]}>{slide.content } </Text>
              {/*Això és l'animació per respirar */}
             <View style={{overflow: 'hidden',backgroundColor:'#37A547',width:200,borderRadius:100,alignContent:'center',alignItems:'center',justifyContent:'center'}}>
              <Text style={{position:'absolute', fontFamily:'Rubik-Bold'}}>BREATHE IN</Text>
              {currentSlide ==4 && estic ==1 &&<Animated.View style={[styles.popup2, styles.nosurt, { transform: [{ translateY: finaltopbreath }] }]} visible={true}>
           
             <Text style={{fontFamily:'Rubik-Bold'}}>BREATHE OUT</Text>
              </Animated.View>}
              {currentSlide==5  && estic ==1  &&<Animated.View style={[styles.popup2, styles.nosurt, { transform: [{ translateY: finaltopbreath }] }]} visible={true}>
           
           <Text style={{fontFamily:'Rubik-Bold'}}>BREATHE OUT</Text>
            </Animated.View>}
            </View>  
  {currentSlide !== slides.length-1 && <TouchableOpacity onPress={()=>{playSound(currentSlide)}} style={{textAlign:'center',alignItems:'center',width:''}}><AntDesign name="sound" size={55} color="white" /></TouchableOpacity>}
  
             {/* <View style={[{ alignItems: 'center', position: 'absolute', width: '100%', top: height * 0.72 ,backgroundColor:'blue'}]}>
                <Image source={slide.image} style={styles.imatge} />
              </View>*/}
            </View>
          )}
        </View>
      </ScrollView>
    );
  };
 
  const incorrectoStyle = useMemo(() => ({
    transform: [{ translateY: dolentatop }],
  }), [dolentatop]);

  const correctoStyle = useMemo(() => ({
    transform: [{ translateY: bonatop }],
  }), [bonatop]);

  const acabadoStyle = useMemo(() => ({
    transform: [{ translateY: finaltopbreath }],
  }), [finaltopbreath]);
  const MyComponent = React.memo((props) => {
    // Render logic
  });
  return (
    <View style={styles.container}>
{final && (
  <View style={styles.return}>
   <View style={{height:height*0.8,width:width,borderRadius:30,justifyContent:'center'}}>
    <Text style={[styles.title, styles.centeredText]}>WHAT DO YOU{'\n'}WANT TO DO?</Text>
     <View style={styles.optionsContainer}>
      <TouchableOpacity onPress={greet}>
        <View style={[styles.idees, styles.row, styles.alignCenter]}>
          <Ionicons name="arrow-back" style={styles.icon} size={54} color="white" />
          <Text style={styles.optionText}>GO BACK HOME</Text>
        </View>
      </TouchableOpacity>
      <TouchableOpacity onPress={finaltreu}>
        <View style={[styles.idees, styles.row, styles.alignCenter]}>
          <View style={[styles.lesson, styles.panicLesson]}>
            <Text style={styles.boldText}>Panic Attack</Text>
          </View>
          <View style={[styles.lesson,{position:'absolute'},{top:7},{zIndex:-1}]}><Text style={styles.boldText}>Panic Attack</Text></View>
   
          <Text style={styles.optionText}>DO IT AGAIN</Text>
        </View>
      </TouchableOpacity>
      <TouchableOpacity onPress={routerdiary}>
        <View style={[styles.idees, styles.row, styles.alignCenter]}>
          <MaterialIcons style={styles.iconachat} name="question-answer" size={84} color="white" />
          <Text style={styles.optionText}>TALK WITH AI</Text>
        </View>
      </TouchableOpacity>
    </View>
   </View>  
  </View>
)}
      {slides.map(renderSlide)}
      <MyComponent/>

      <View style={styles.navButtons}>
        <View>
         <TouchableOpacity onPress={() => changeSlide(-1)} style={[styles.button,{zIndex:5}]}>
          <Text style={styles.buttonText}>Previous</Text>
         </TouchableOpacity>
         <TouchableOpacity onPress={() => changeSlide(-1)} style={[styles.button,{zIndex:2},{marginTop:15},{backgroundColor:'#37A547'},{position:'absolute'}]}>
          <Text style={styles.buttonText}>Previous</Text>
        </TouchableOpacity>
        </View>
        {/**Next butons */}
        <View>
         <TouchableOpacity onPress={() => changeSlide(1)} style={[styles.button,{zIndex:5}]}>
          <Text style={styles.buttonText}>Next</Text>
         </TouchableOpacity>
         <TouchableOpacity onPress={() => changeSlide(1)} style={[styles.button, {position:'absolute'},{zIndex:2},{marginTop:15},{backgroundColor:'#37A547'}]}>
          <Text style={[styles.buttonText,{color:'#37A547'}]}>Next</Text>
        </TouchableOpacity>
        </View>
        {/*Ombra */}
        
      </View>
    </View>
  );
};

const slideColors = ['#333645'];

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    //fontFamily:'Rubik',
    color:'white',
  },
  iconachat:{
    marginLeft:12,
  },
  return:{
    height:height,
    width:width,
    position:'absolute',
    alignItems:'center',
    justifyContent:'center',
    zIndex:1000000,
    backgroundColor:'#232531',
 
  },
  popup: {
    transition: 'all 500ms ease-out',
   
    alignItems: 'center',
    fontSize: 45,
    justifyContent: 'flex-end',
    width: '100%',
    height: height * alturaslide,
    zIndex: 50,
    color: 'black',
    backgroundColor: 'red',
  },
  lesson: {
    width: 100,
    height: 90,
    backgroundColor:lila,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    position:'relative',
    marginVertical: 10,
    marginHorizontal:6,
    
    elevation: 3,
  },
  imatge:{
    height:width*0.4,
    position:'absolute',
    width:width*0.4,
    left:width*0.1,
    bottom:0,
  },
  textoss:{
    color:'#9499BB',
    marginTop:3,
    width:width*0.34,
    fontSize:18,
    letterSpacing:-1,

  },
  centeredText: {
    fontSize: 40,
    textAlign: 'center',
  },
  optionsContainer: {
    alignItems: 'center',
 
 
    borderTopLeftRadius:90,
  },
  idees:{
    width:width*0.96,
    flexDirection: 'row',
    alignItems: 'center',
    marginTop:height*0.03,
    
    alignContent:'center',
    height:width*0.33,
    backgroundColor:'#333645',
    borderRadius:40,
    
    alignItems:'center',
   

  },
  panicLesson: {
    backgroundColor: '#cb9fff',
  },
  backgroundLesson: {
    backgroundColor: '#563E72',
    zIndex: -1,
    position: 'absolute',
    top: 10,
  },
  boldText: {
    fontWeight: 'bold',
  },
  row: {
    flexDirection: 'row',

  },
  alignCenter: {
    alignItems: 'center',
  },
  icon: {
    marginLeft: 15,
  },
  optionText: {
    color: 'white',
    fontSize: 30,
    backgroundColor:'blue',
    justifyContent: 'center',
    fontFamily: 'Rubik-Bold',
  },
  popup2: {

    backgroundColor:'#88FB98',
    alignItems: 'center',
    fontSize: 45,
    justifyContent: 'center',
    width: 200,
    height: 200,
    zIndex: 14450,
    color: 'black',
    top:0,
  
    letterSpacing:-1,
    backgroundColor: '#88FB98',
  },
  surtfinal: {
    top: height * 0,
  },
  surt: {
    fontSize: 45,
    top: height * 0.9,
  },
  nosurt: {
   
  },
  popuptext: {
    letterSpacing:-3.1,
    fontSize: 45,
    textAlign: 'center',
    marginBottom:20,
    fontWeight:'bold',
    color:'white',
    position: 'relative',
  },
  ampli: {
    width: '100%',
    justifyContent:'flex-end',
    textAlign: 'c',
    height: '100%',
    
    top: '20',
  },
  optionText:{color:'white',width:'100%', fontWeight:'bold',fontSize:30,marginLeft:10,letterSpacing:-0.3, },
  malament: {
    width: '100%',
    height: 100,
    backgroundColor: 'red',
    bottom: 0,
    zIndex: 20,
    position: 'absolute',
    transition: 'bottom 1s ease-out',
  },
  helloTouchable: {
   
    fontWeight:'bolder',
    textAlign: 'center',
    fontSize: 20,
    position: 'sticky',
    top: 40,
    zIndex: 1,
    fontWeight: 'bold',
    paddingBottom: 10,
    paddingTop: 10,
    color: 'white',
    marginTop: 10,
    backgroundColor: '#88FB98',
    borderRadius: 8,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: 120,
    shadowColor: '#9a3562',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 1,
    shadowRadius: 1,
    elevation: 3,
  },
  contentor: {
    alignItems: 'center',
    top: 50,
  },
  preguntes: {
    alignItems: 'center',
  },
  touchable: {
    textAlign: 'center',
    fontSize: 17,
    backgroundColor:'red',
    position: 'sticky',
    top: 10,
    zIndex: 1,
    
    paddingBottom: 10,
    paddingTop: 10,
    color: 'white',
    marginTop: 10,
    backgroundColor: lila[0],
    borderRadius: 8,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: 300,
    shadowColor: '#629a35',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 1,
    shadowRadius: 1,
    elevation: 3,
  },
  icona: {
    textAlign: 'center',
  },
  pressed: {
    textAlign: 'center',
    fontSize: 20,
    position: 'sticky',
    top: 10,
    zIndex: 1,
    fontWeight: 'bold',
    paddingBottom: 10,
    paddingTop: 10,
    paddingLeft: 10,
    color: 'white',
    marginTop: 10,
    
    borderRadius: 8,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: 300,
    shadowColor: '#7ac142',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 1,
    elevation: 3,
  },
  levelContainer: {
    width: width * 0.8,
  },
  levelLabel: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
    width: width,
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
    backgroundColor: '#fff',
    borderRadius: 5,
    position: 'relative',
    width: width * 0.8,
  },
  levelProgress: {
    height: '100%',
    borderRadius: 5,
  },
  slide: {
    width: '100%',
   
    padding: 30,
  },
  slideContent: {
    flexGrow: 1,
    alignItems: 'center',
    width: '100%',
  },
  title: {
    fontSize: 24,
    letterSpacing:-1.1,
    fontWeight:'bold',
    fontFamily:'Rubik-Bold',
    marginBottom: height*0.005,
   
 
    color:'white',
    textAlign: 'center',
  },
  text: {
    fontSize: 30,
    width: width * 0.8,
    marginTop:height*0.05,
    color:'white',
   
    fontFamily:'Rubik-Bold',
    textAlign:'center',
    alignItems:'center',

    alignContent:'center',
  },
  listItem: {
    fontSize: 21,
    marginBottom: 10,
    textAlign: 'center',
    width: '80%',
  },
  navButtons: {
    flexDirection: 'row',
    justifyContent: 'center',
    position: 'absolute',
    bottom: height*0.1,
    left: 0,
    right: 0,
  },
  button: {
    backgroundColor: '#88FB98',
    padding: 10,
 
    margin: 10,
    borderRadius: 5,
    width:width*0.3, 
    alignItems:'center',
  },
  buttonText: {
    color: 'white',
    width:width*0.2, 
    textAlign:'center',
    fontWeight:'bold',
    fontSize: 18,
  },
});

export default CybersecurityPresentation;

import React, { useState, useRef, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Image, Animated, Dimensions } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { useFonts } from 'expo-font';
import Constants from "expo-constants";

const { width, height } = Dimensions.get('window');
let ombra =['#654092','#B48E02','#6996AC',"#B36E47"];
let lila = ['#cb9fff',"#fede67","#94d9fb","#fd9a63"];
let alturaslide = 0.5;
const tamanyimatge = width*0.05;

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

const CybersecurityPresentation = (slideos) => {
  console.log("number"+slideos.number);
  const [points, setPoints] = useState(0);
  const [completedLevels, setCompletedLevels] = useState([]);
  useEffect(() => {
  
    // Load points and completed levels from storage
    const loadData = async () => {
      try {
       
      } catch (e) {
        console.log("y",e);
        console.log("s");
      }
    };

    loadData();
  }, []);

  // Function to save points and completed levels to storage
  const saveData = async (newPoints, newLevels) => {
    try {
      console.log("puntsreals"+newPoints.toString());
      await AsyncStorage.setItem('points', newPoints.toString());
      await AsyncStorage.setItem('completedLevels', JSON.stringify(newLevels));
    } catch (e) {
      console.log("s",e);
    }
  };
  const completeLevel = (levelId) => {
    if (!completedLevels.includes(levelId)) {
      console.log("completelevel"+levelId);
      console.log("fi");

      const newPoints = points + 100;
      const newLevels = [...completedLevels, levelId];
      setPoints(newPoints);
      setCompletedLevels(newLevels);
      
   
      saveData(newPoints, newLevels);
      console.log(`Level ${JSON.stringify(completedLevels,null,2)} completed. Points awarded: 100`);
    } else {
      console.log(`Level ${levelId} already completed. No points awarded.`);
    }
  };
  const [fontsLoaded] = useFonts({
    'Rubik-Bold': require('../Lato,Rubik/Rubik/static/Rubik-Medium.ttf'),
    'Rubik-Black': require('../Lato,Rubik/Rubik/static/Rubik-Italic.ttf'),
  });
  let holas = "<Text>mmm</Text>";
  let slides = Object.entries(slideos)[0][1];
  console.log("slides"+JSON.stringify(slides[0][1]));
  const dolentatop = useRef(new Animated.Value(0)).current;
  const bonatop = useRef(new Animated.Value(0)).current;
  const finaltop = useRef(new Animated.Value(0)).current;
 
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
      router.back();
      
      completeLevel(slideos.number);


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
      toValue: height*0.7 ,
      duration: 600,
      useNativeDriver: true,
    }).start();
  };

  const handleModal2 = () => {
    setIsModalVisible2(!isModalVisible2);
    Animated.timing(bonatop, {
      toValue: height*0.7,
      duration: 600,
      useNativeDriver: true,
    }).start();
  };

  const handleModal3 = () => {
    Animated.timing(finaltop, {
      toValue: -height*0.7,
      duration: 600,
      useNativeDriver: true,
    }).start();
    setIsModalVisible3(!isModalVisible3);
  };

  const handleModal3baixa = () => {
    manejarAsyncStorage();
    Animated.timing(finaltop, {
      toValue: height*0.7,
      duration: 600,
      useNativeDriver: true,
    }).start();
    setIsModalVisible3(!isModalVisible3);
  };

  const changeSlide = (direction) => {
    Animated.timing(bonatop, {
      toValue: height*0.7,
      duration: 600,
      useNativeDriver: true,
    }).start();
    Animated.timing(dolentatop, {
      toValue: height*0.7,
      duration: 600,
      useNativeDriver: true,
    }).start();

    console.log(bonatop.value+"bona");
    if (currentSlide == 0 && direction == -1) {
      return;
    } else {
      let newSlide = currentSlide + direction;
      setIsPressed("c");
      if (newSlide < 0) newSlide = slides.length - 1;
      if (newSlide >= slides.length) {
        handleModal3();
        newSlide = slides.length - 1;
      }
      setCurrentSlide(newSlide);
    }
  };

  const checkAnswer = (index) => {
    setShowResult(true);
    if (isPressed == slides[currentSlide].resposta) {
      Animated.timing(bonatop, {
        toValue: -height*0.7,
        duration: 600,
        useNativeDriver: true,
      }).start();
    } else {
      handleModal();
      Animated.timing(dolentatop, {
        toValue: -height*0.7 ,
        duration: 600,
        useNativeDriver: true,
      }).start();
    }
  };

  const handleAnswerChange = (answer) => {
    setIsPressed(answer);
    setSelectedAnswer(answer);
    setShowResult(true);
  };

  const renderSlide = (slide, index) => {
    const isActive = index === currentSlide;
    if(typeof slide.content === 'string'){
     
      const newString = slide.content.replace(/saleee/g,  {backgroundColor:lila[index % lila.length]});
    }
    else{
  
    }
   
   
    const isAdjacent = Math.abs(index - currentSlide) <= 0 || (index === 0 && currentSlide === slides.length - 1) || (index === slides.length - 1 && currentSlide === 0);
    return (
      isAdjacent && <ScrollView
        key={index}
        style={[
          styles.slide,
          { backgroundColor: slideColors[(index % slideColors.length) ] },
          { display: isActive ? 'flex' : 'none' },
          { height: height+Constants.statusBarHeight },
          { width: width },
        ]}
        contentContainerStyle={styles.slideContent}
      >
        <View style={styles.contentor}>
          <LevelBar label={"hola"} value={(currentSlide + 1) / slides.length * 100} color={"red"} />
          <Text style={styles.title}>{slide.title}</Text>
          {Array.isArray(slide.content) ? (
            <View style={styles.preguntes}>
              {slide.content.map((item, idx) => (
                <View key={idx}>
                  <TouchableOpacity
                    key={`option-${idx}`}
                    style={[
                      styles.touchable,
                      isPressed === idx && styles.pressed,isPressed !=idx && {backgroundColor:lila[index % lila.length]},isPressed ===idx && {backgroundColor:ombra[index % ombra.length]}, 
                    ]}
                    onPress={() => handleAnswerChange(idx)}
                  >
                    <Text style={styles.optionText}>{item}</Text>
                  </TouchableOpacity>
                  {/*Ombra buto preguntes */}
                  <TouchableOpacity style={[styles.touchable, {position:'absolute'},{top:13},{backgroundColor:ombra[index % ombra.length]},{zIndex:-1},]}><Text style={[{color:ombra[index % ombra.length]},styles.optionText]}>{item}</Text></TouchableOpacity>
                </View>
              ))}
            <View style={[{position:'relative'},slide.content[0].length >30 && slide.content[1].length >30 && slide.content[2].length >30 ? {marginTop:3} : {marginTop:30}]}>
              <TouchableOpacity
                style={[styles.helloTouchable,,{marginTop:0}]}
                onPress={() => checkAnswer(index)}
              >
                <Text style={[styles.optionText,{textAlign:'center'}]}>Correct</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.helloTouchable,{position:'absolute'},{marginTop:3},{backgroundColor:'#3CB44C'},{zIndex:-1}]}
              >
                <Text style={[styles.optionText,{textAlign:'center'}]}>Correct</Text>
              </TouchableOpacity>
            </View>  
            </View>
          ) : (
            <View style={{alignContent: 'center',alignItems:'center'}}>
          
            <Text style={[styles.text,{letterSpacing:-0.2}]}>  {slide.content}</Text>
             <View style={[{alignItems:'center', position:'absolute'},{ alignContent:'center'},{width:width*0.7},{height:100},{top:height*0.30}]}>
              <Image source={slide.image} style={styles.imatge}/>
             
             </View>
            </View>
          )}
        </View>
      </ScrollView>
    );
  };

  return (
    <View style={styles.container}>
      {slides.map(renderSlide)}
      <Animated.View style={[styles.popup, styles.nosurt, { transform: [{ translateY: dolentatop }] }]} visible={isModalVisible}>
        <TouchableOpacity style={{ alignItems: 'center' }} onPress={handleModal}>
          <View style={styles.ampli}>
            <Text style={styles.popuptext}>Incorrecte</Text>
          </View>
        </TouchableOpacity>
      </Animated.View>
      <Animated.View style={[styles.popup2, styles.nosurt, { transform: [{ translateY: bonatop }] }]} visible={isModalVisible2}>
        <TouchableOpacity style={{ alignItems: 'center' }} onPress={handleModal2}>
          <View style={styles.ampli}>
            <Text style={styles.popuptext}>Correcte</Text>
          </View>
        </TouchableOpacity>
      </Animated.View>
      <Animated.View style={[styles.popup2, styles.nosurt, { transform: [{ translateY: finaltop }] }]} visible={isModalVisible3}>
        <TouchableOpacity style={{ alignItems: 'center' }} onPress={handleModal3baixa}>
          <View style={styles.ampli}>
            <Text style={styles.popuptext}>¡HAS ACABAT!</Text>
          </View>
        </TouchableOpacity>
      </Animated.View>
      <View style={styles.navButtons}>
        <View>
         <TouchableOpacity onPress={() => changeSlide(-1)} style={[styles.button,{zIndex:5}]}>
          <Text style={styles.buttonText}>Before</Text>
         </TouchableOpacity>
         <TouchableOpacity onPress={() => changeSlide(-1)} style={[styles.button,{zIndex:2},{marginTop:15},{backgroundColor:'#37A547'},{position:'absolute'}]}>
          <Text style={styles.buttonText}>Before</Text>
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
  popup: {
    transition: 'all 500ms ease-out',
    position: 'absolute',
    alignItems: 'center',
    fontSize: 45,
    justifyContent: 'center',
    width: '80%',
    borderRadius:10,
    height: height * 0.4,
    zIndex: 50,
    color: 'black',
    backgroundColor: 'red',
  },
  imatge:{
    height:width*0.3,
    alignContent:'center',
    width:width*0.8,
   
   
    
  },
  popup2: {
    transition: 'all 500ms ease-out',
    position: 'absolute',
    alignItems: 'center',
    fontSize: 45,
    justifyContent: 'center',
    width: '80%',
    borderRadius:10,
    height: height * 0.4,
    zIndex: 50,
    color: 'black',
    borderWidth:2,
    borderColor:'#37A547',
  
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
    top: height+Constants.statusBarHeight,
  },
  popuptext: {
    letterSpacing:-3.1,
    fontSize: 40,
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
  optionText:{color:'white', textAlign:'center',width:'100%', 
    letterSpacing:-0.3, fontFamily:'Rubik-Black'},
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
    top: 0,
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
    fontSize: 28,
    letterSpacing:-1.1,
    fontFamily:'Rubik-Black',
    marginBottom: 10,
    top: 0,
    marginTop:height*0.05,
    color:'white',
    textAlign: 'center',
  },
  text: {
    fontSize: 20,
    width: width * 0.8,
    color:'white',
    
    fontFamily:'Rubik-Bold',
 
    height: '100%',
    textAlign: 'center',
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
    bottom: 90,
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

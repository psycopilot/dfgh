import React, { useState, useRef, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Image, Animated, Dimensions } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { useFonts } from 'expo-font';
import Constants from "expo-constants";
import MatchColumns from './Cybercomponents/RelacionarElementos.jsx';
const { width, height } = Dimensions.get('window');
let ombra =['#654092','#B48E02','#6996AC',"#B36E47"];
let lila = ['#cb9fff',"#fede67","#94d9fb","#fd9a63"];
let alturaslide = 0.5;
const tamanyimatge = width*0.05;
export const lessons1a1 = [
    {id:1,
    number: '1',
    exercicis:[
      {
        "teoria": true,
        "title": "Exemple de teoria",
        "content":<> <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[0]},]}>Això seria</Text> un exemple d'apartat teòric</>,
        //"image":require("./images/hola.png"),
      },

      
      {
        "teoria": true,
        "resposta": 1,
        "title": "Quin és la llei de la unió europea que legisla sobre protecció de dades?",
        "content": ["PIPEDA", "GDPR", "CPRA"]
      },
        
      {
        "teoria": true,
        "resposta": 1,
        "title": "Quin és la llei de la unió europea que legisla sobre protecció de dades?",
        "content": ["PIPEDA", "GDPR", "CPRA"]
      },
        
      {
        "teoria": true,
        "resposta": 1,
        "title": "Quin és la llei de la unió europea que legisla sobre protecció de dades?",
        "content": ["PIPEDA", "GDPR", "CPRA"]
      },
      
       
   ] },
   {id:2,
    number: '2',
    exercicis:[
      {
        "teoria": true,
        "title": "Exemple de teoria",
        "content":<> <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[0]},]}>Això seria</Text> un exemple d'apartat teòric</>,
        //"image":require("./images/hola.png"),
      },

      
      {
        "teoria": true,
        "resposta": 1,
        "title": "Quin és la llei de la unió europea que legisla sobre protecció de dades?",
        "content": ["PIPEDA", "GDPR", "CPRA"]
      },
      
       
   ] },
   {id:3,
    number: '3',
    exercicis:[
      {
        "teoria": true,
        "title": "Exemple de teoria",
        "content":<> <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[0]},]}>Això seria</Text> un exemple d'apartat teòric</>,
        //"image":require("./images/hola.png"),
      },

      
      {
        "teoria": true,
        "resposta": 1,
        "title": "Quin és la llei de la unió europea que legisla sobre protecció de dades?",
        "content": ["PIPEDA", "GDPR", "CPRA"]
      },
      {
        "teoria": true,
        "resposta": 1,
        "title": "Quin és la llei de la unió europea que legisla sobre protecció de dades?",
        "content": ["PIPEDA", "GDPR", "CPRA"]
      },
      {
        "teoria": true,
        "resposta": 1,
        "title": "Quin és la llei de la unió europea que legisla sobre protecció de dades?",
        "content": ["PIPEDA", "GDPR", "CPRA"]
      },
      
       
   ] },
    { id: 4, number: '4', exercicis:[ {
      "teoria": true,
      "title": "INTRODUCCIÓN A LA RELACIÓN ENTRE ALIMENTACIÓN Y CEREBRO",
      "content": <>La <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[0]},]}>alimentación</Text> influye directamente en el <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[0]},]}>cerebro</Text> y en cómo nos sentimos. Los alimentos que consumimos pueden afectar la <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[0]},]}>química cerebral</Text>, impactando nuestras emociones y cognición."</>,
    },
  
    
]},
    { id: 3, number: '3', exercicis:[{
      "teoria": true,
      "title": "INTRODUCCIÓN A LA INFLUENCIA DE LA DIETA EN EL ESTADO DE ÁNIMO",
      "content": <>
        La <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[0]},]}>dieta</Text> puede tener un impacto significativo en el <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[0]},]}>estado de ánimo</Text>. Los estudios muestran que ciertos <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[0]},]}>alimentos</Text> pueden afectar positivamente o negativamente nuestras <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[0]},]}>emociones</Text> y <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[0]},]}>sentimientos</Text>.
      </>
    },
  
  ] },
  
  ];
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
          <MatchColumns/>
          <LevelBar label={"hola"} value={(currentSlide + 1) / slides.length * 100} color={"red"} />
          <Text style={styles.title}>Match the two columns</Text>
          {Array.isArray(slide.content) ? (
            <View style={styles.preguntes}>
              {/*drag and drop inici */}
              <View style={styles.posaElements}>
                <View style={[styles.helloTouchable2]}>
                   <Text style={[styles.optionText,{textAlign:'center'}]}> Multi-Factor Authentication (MFA)</Text>
                </View>
                <TouchableOpacity style={[styles.helloTouchable2,{position:'absolute'},{marginTop:15},{backgroundColor:'#3CB44C'},{zIndex:-1}]}>
                <Text style={[styles.optionText,{textAlign:'center'}]}> Multi-Factor Authentication (MFA)</Text>
               </TouchableOpacity>
                <View style={[styles.helloTouchable2]}>
                   <Text style={[styles.optionText,{textAlign:'center'}]}>Single Sign-On (SSO)</Text>
                </View>
                  <TouchableOpacity style={[styles.helloTouchable2,{position:'absolute'},{marginTop:85},{backgroundColor:'#3CB44C'},{zIndex:-1}]}>
                <Text style={[styles.optionText,{textAlign:'center'}]}>Single Sign-On (SSO)</Text>
               </TouchableOpacity>
                <View style={[styles.helloTouchable2]}>
                   <Text style={[styles.optionText,{textAlign:'center'}]}>3. Role-Based Access Control (RBAC)</Text>
                </View>
                 <TouchableOpacity style={[styles.helloTouchable2,{position:'absolute'},{marginTop:154},{backgroundColor:'#3CB44C'},{zIndex:-1}]}>
                <Text style={[styles.optionText,{textAlign:'center'}]}>3. Role-Based Access Control (RBAC)</Text>
               </TouchableOpacity>
                
                 
                
              </View>
            <View style={styles.butons}>

              <View style={[styles.butodraganddrop, {marginTop: 10}]}>
                <TouchableOpacity style={[styles.helloTouchable,,{marginTop:0}]} onPress={() => checkAnswer(index)}>
                  <Text style={[styles.optionText,{textAlign:'center'}]}>A. Centralized service allowing users to access multiple applications with one set of credentials.</Text>
               </TouchableOpacity>
               <TouchableOpacity style={[styles.helloTouchable,{position:'absolute'},{marginTop:3},{backgroundColor:'#3CB44C'},{zIndex:-1}]}>
                <Text style={[styles.optionText,{textAlign:'center'}]}>A. Centralized service allowing users to access multiple applications with one set of credentials.</Text>
               </TouchableOpacity>
              </View>
              <View style={[styles.butodraganddrop, {marginTop: 10}]}>
                <TouchableOpacity style={[styles.helloTouchable,,{marginTop:0}]} onPress={() => checkAnswer(index)}>
                  <Text style={[styles.optionText,{textAlign:'center'}]}>B. Granting permissions to users based on their role within an organization.</Text>
               </TouchableOpacity>
               <TouchableOpacity style={[styles.helloTouchable,{position:'absolute'},{marginTop:3},{backgroundColor:'#3CB44C'},{zIndex:-1}]}>
                <Text style={[styles.optionText,{textAlign:'center'}]}>B. Granting permissions to users based on their role within an organization.</Text>
               </TouchableOpacity>
              </View>
               <View style={[styles.butodraganddrop, {marginTop: 10}]}>
                <TouchableOpacity style={[styles.helloTouchable,,{marginTop:0}]} onPress={() => checkAnswer(index)}>
                  <Text style={[styles.optionText,{textAlign:'center'}]}>	C. Authentication requiring two or more independent proof points (e.g., password + fingerprint).</Text>
               </TouchableOpacity>
               <TouchableOpacity style={[styles.helloTouchable,{position:'absolute'},{marginTop:3},{backgroundColor:'#3CB44C'},{zIndex:-1}]}>
                <Text style={[styles.optionText,{textAlign:'center'}]}>	C. Authentication requiring two or more independent proof points (e.g., password + fingerprint).</Text>
               </TouchableOpacity>
              </View>
               <View style={[styles.butodraganddrop, {marginTop: 10}]}>
                
              </View>
                  
            </View>
            {/*Drag and drop final */}
            <View style={[{position:'relative'},slide.content[0].length >30 && slide.content[1].length >30 && slide.content[2].length >30 ? {marginTop:3} : {marginTop:40}]}>
              <TouchableOpacity
                style={[styles.helloTouchable,,{marginTop:0}]}
                onPress={() => checkAnswer(index)}
              >
                <Text style={[styles.optionText,{textAlign:'center'}]}>Correct</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.helloTouchable,{position:'absolute'},{marginTop:3},{backgroundColor:'#3CB44C'},{zIndex:-1}]}
              >
                <Text style={[styles.optionText,{textAlign:'center'}]}>Corregir</Text>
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
export default function inicidiets(){

  let vola=lessons1a1[0].number;
  //console.log(AsyncStorage.getItem('hello'));

    return ( <View style={styles.container}>
       
       <CybersecurityPresentation slideos={lessons1a1[0].exercicis} number={1}/> 
      </View>)
}
//
const slideColors = ['#333645'];

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    //fontFamily:'Rubik',
    color:'white',
  },
  butodraganddrop: {
    
  
  },
  butons:{
 
    justifyContent: 'center',
    width: '100%',
    flexWrap: 'wrap',
    positon:'absolute',
    left:100,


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
    height:width*0.5,
    alignContent:'center',
    width:width*0.5,
   
   
    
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
    letterSpacing:-0.5, fontFamily:'Rubik-Black'},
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
    fontSize: 5,
    position: 'sticky',
 
    zIndex: 1,
    fontWeight: 'bold',
 
    color: 'white',
    marginTop: 10,
    backgroundColor: '#88FB98',
    borderRadius: 8,
    padding: 5,
    marginLeft: 2,
    marginRight: 2,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: 170,
    shadowColor: '#9a3562',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 1,
    shadowRadius: 1,
    elevation: 3,
  
  },
    helloTouchable2: {
   
     fontWeight:'bolder',
    textAlign: 'center',
    fontSize: 1,
    position: 'sticky',
 
    zIndex: 1,
    fontWeight: 'bold',
 
    color: 'white',
    marginTop: 10,
    backgroundColor: '#88FB98',
    borderRadius: 8,
    padding: 5,
    marginLeft: 2,
    marginRight: 2,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: 120,
    height:60,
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
  posaElements:{

    borderColor:'#fff',
    position: 'absolute',
  
    height: 50,
    width: '100%',

  
    alignContent: 'center',

  },
  preguntes: {
    alignItems: 'center',

    width: '100%',
   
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


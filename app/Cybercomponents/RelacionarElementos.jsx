/**
 
   Posibles errors, en el handle ha d'haver posicio declarada
 
   */
import PropTypes from 'prop-types';
import React, { useRef, useState, useEffect, useCallback } from 'react';
const ombra = '#bababaff';
import {
  View,
  StyleSheet,
  PanResponder,
  Dimensions,
  TouchableOpacity,
  Text,
  UIManager,
  Image,
  findNodeHandle,
  SafeAreaView,
  Animated
} from 'react-native';
import Svg, { Line } from 'react-native-svg';
import Colors from "../colors";
import { useFonts } from 'expo-font';
import Constants from "expo-constants";
import { Video, ResizeMode } from 'expo-av';
// ----- Constantes “de toda la vida” ------------------------------------------
const { width: SCREEN_W, height: SCREEN_H } = Dimensions.get('window');
const BOX_SIZE = SCREEN_W*0.4;
const ConstantsStatusBarHeight = Constants.statusBarHeight;
const distanciaARanura=5500;
const ValorACanviarPosicio= 600;
const START_POS_1 = { x: 0, y: SCREEN_H * 0.7};
const START_POS_2 = { x: SCREEN_W * 0.4, y: SCREEN_H * 0.7 };
const Ranura1posinicial = { x: 80, y: 0 };
const Ranura2posinicial = { x: 50, y: 400 };
const Ranura3posinicial = { x: SCREEN_W * 0.3, y: SCREEN_H * 0.9 };
const Ranura4posinicial = { x: SCREEN_W * 0.3, y: SCREEN_H * 0.9 };
const Ranura5posinicial = { x: SCREEN_W * 0.3, y: SCREEN_H * 0.9 };
const Ranura6posinicial = { x: SCREEN_W * 0.3, y: SCREEN_H * 0.9 };
const posicioRespostesARanures = [9,9,9,9];

const MiComponente = ({ informacioPregunta, haSuperatUnNivell,haResposCorrectament, haResposIncorrectament, canviPos}) =>{
    const [fontsLoaded] = useFonts({
      'Rubik-Bold': require('../../Lato,Rubik/Rubik/static/Rubik-Medium.ttf'),
      'Rubik-Black': require('../../Lato,Rubik/Rubik/static/Rubik-Italic.ttf'),
         'Rubik-BlackBo': require('../../Lato,Rubik/Rubik/static/Rubik-Black.ttf'),
    });
    function DistanciaRespostes() {
    const respostesposicio = []; 
    // El punt inicial es calcula restant la distancia total - 4 vegades el tamany de les respostes - el 6 px de marge entre resposta y com que hi ha el marge esquerra i dreta divideixo entre 2
    respostesposicio[0] = (SCREEN_W -4*SCREEN_W*0.201 -12)/2;
    respostesposicio[1] = (SCREEN_W -4*SCREEN_W*0.201 -12)/2 + SCREEN_W*0.20+3;
    respostesposicio[2] = (SCREEN_W -4*SCREEN_W*0.201 -12)/2 + SCREEN_W*0.40+6;
    respostesposicio[3] = (SCREEN_W -4*SCREEN_W*0.201 -12)/2 + SCREEN_W*0.60+9;    
    return respostesposicio;
  }
 const video = useRef(null);
  const [status, setStatus] = useState({});

  const playFrom = async (seconds) => {
    if (video.current) {
      await video.current.setPositionAsync(seconds * 1000);
      await video.current.playAsync();

    }
  };

  const pauseVideo = async () => {
    if (video.current) {
      await video.current.pauseAsync();
    }
  };
  const ajusteCordenadasY = 126.24371337890625;
  const ajusteCordenadasYfila2 = 238;
  const DistanciaRespostesarray = DistanciaRespostes();
  const AlturaRespostaInicial = SCREEN_H*0;
  const contenidorResposta1 = useRef(null);
  const contenidorResposta2 = useRef(null);
  const contenidorResposta3 = useRef(null);
  const contenidorResposta4 = useRef(null);
  const positionRef = useRef({ left: 0, top: 0 });
  const positionRef2 = useRef({ left: 0, top: 0 });
  const positionRef3 = useRef({ left: 0, top: 0 });
  const positionRef4 = useRef({ left: 0, top: 0 });
  const [opacity] = useState(new Animated.Value(0));
    const onReadyForDisplay = useCallback(() => {
      console.log("onReadyForDisplay");
    Animated.timing(opacity, { toValue: 1, duration: 150, useNativeDriver: true }).start();
  }, [opacity]);

  // ✅ Guarda el status en un ref para NO re-renderizar la pantalla 30x/seg
  const statusRef = useRef(null);
  const onPlaybackStatusUpdate = useCallback((s) => {
    statusRef.current = s;
    // Si necesitas reflejar algo en UI, hazlo con un throttle/debounce:
    // if (Date.now() - (statusRef.current?.t || 0) > 250) setAlgo(...);
  }, []);

  const [canviPosition, setCanviPosition] = useState([true, false, false]);
  
    useEffect(() => {
       console.log('😁😁😁😁😁😁😁😁😁', haSuperatUnNivell);
    }, [haSuperatUnNivell]); // <- dependencia: se ejecuta cuando cambia
    useEffect(() => {
      
      console.log("🔥🔥🔥🔥", canviPos);
    const handle = findNodeHandle(contenidorResposta1.current);
    if (handle) {
        UIManager.measureInWindow(handle, (x, y, width, height) => {
          console.log('left (x):', x);
          console.log('top (y):', y);
          console.log('width:', width);
          console.log('height:', height);
          const statusbar =  y;
          positionRef.current = { left: x, top: statusbar -297.60009765625 -ajusteCordenadasY };
          // Aquí puedes guardar x e y en una variable de estado o ref

        });
      }
    const handle2 = findNodeHandle(contenidorResposta2.current);
    if (handle2) {
        UIManager.measureInWindow(handle2, (x, y, width, height) => {
          console.log('Positionref2 left (x):', x);
          console.log('Positionref2 top (y):', y);
          console.log('Positionref2 width:', width);
          console.log('Positionref2 height:', height);
          const statusbar =  y;
          positionRef2.current = { left: x, top: statusbar  -297.60009765625 -ajusteCordenadasY};
          // Aquí puedes guardar x e y en una variable de estado o ref

        });
      }
    const handle3 = findNodeHandle(contenidorResposta3.current);
    if (handle3) {
        UIManager.measureInWindow(handle3, (x, y, width, height) => {
          console.log('Positionref3 left (x):', x);
          console.log('Positionref3 top (y):', y);
          console.log('Positionref3 width:', width);
          console.log('Positionref3 height:', height);
          const statusbar =  y;
          positionRef3.current = { left: x, top: statusbar -297.60009765625 -ajusteCordenadasY};
          // Aquí puedes guardar x e y en una variable de estado o ref

        });
      }
    const handle4 = findNodeHandle(contenidorResposta4.current);
    if (handle4) {
        UIManager.measureInWindow(handle4, (x, y, width, height) => {
          console.log('Positionref4 left (x):', x);
          console.log('Positionref4 top (y):', y);
          console.log('Positionref4 width:', width);
          console.log('Positionref4 height:', height);
          const statusbar = y;

          positionRef4.current = { left: x, top: statusbar  -297.60009765625 -ajusteCordenadasY};
          console.log("positionref4", positionRef4.current.top)
          // Aquí puedes guardar x e y en una variable de estado o ref

        });
      }
      
  }, [canviPos]);
  // Posición (centro) de cada cuadrado
    const lastPos = useRef({ x: 0, y: 0 });
    const [box1, setBox1] = useState({x:DistanciaRespostesarray[0],y:AlturaRespostaInicial});
  const [box2, setBox2] = useState({x:DistanciaRespostesarray[1],y:AlturaRespostaInicial});
  const [box3, setBox3] = useState({x:DistanciaRespostesarray[2],y:AlturaRespostaInicial});
  const [box4, setBox4] = useState({x:DistanciaRespostesarray[3],y:AlturaRespostaInicial});
  const [box5, setBox5] = useState({x:DistanciaRespostesarray[0],y:AlturaRespostaInicial});
  const [box6, setBox6] = useState({x:DistanciaRespostesarray[1],y:AlturaRespostaInicial});
  const [box7, setBox7] = useState({x:DistanciaRespostesarray[2],y:AlturaRespostaInicial});
  const [box8, setBox8] = useState({x:DistanciaRespostesarray[3],y:AlturaRespostaInicial});
  const [stateranura1, setStateranura1] = useState(Ranura1posinicial);

  // Última posición fija antes de empezar a arrastrar
  const lastPos1 = useRef(START_POS_1);
  const lastPos2 = useRef(START_POS_2);
  const lastPos3 = useRef(START_POS_2);
  const lastPos4 = useRef(START_POS_2);
  const lastPos5 = useRef(START_POS_2);
  const lastPos6 = useRef(START_POS_2);
  const lastPos7 = useRef(START_POS_2);
  const lastPos8 = useRef(START_POS_2);

  // ------------------------ PanResponder cuadrado 1 --------------------------
const box1Ref = useRef(START_POS_1);
const box2Ref = useRef(START_POS_2);
const box3Ref = useRef({x:0,y:0});
const box4Ref = useRef(START_POS_2);
const box5Ref = useRef(START_POS_2);
const box6Ref = useRef(START_POS_2);
const box7Ref = useRef(START_POS_2);
const box8Ref = useRef(START_POS_2);

const Ranura1 = useRef(Ranura1posinicial);
const Ranura2 = useRef(Ranura2posinicial);
const Ranura3 = useRef(Ranura3posinicial);
const Ranura4 = useRef(Ranura4posinicial);
const Ranura5 = useRef(Ranura5posinicial);
const Ranura6 = useRef(Ranura6posinicial);
//Afegeixo els useffect perque vull un lloc on es guardi el valor inicial de la posició
useEffect(() => {
  box1Ref.current = box1;  
  console.log("ha canviat el box1 " + box1.x +"y grega"+ box1.y);      // se actualiza tras cada render
}, [box1]);
useEffect(() => {
  box2Ref.current = box2;   
  console.log("ha canviat el box2 " + box2.x +" y grega"+ box2.y);     // se actualiza tras cada render
}, [box2]);
useEffect(() => {
  box3Ref.current = box3;        // se actualiza tras cada render
}, [box3]);
useEffect(() => {
  box4Ref.current = box4;        // se actualiza tras cada render
}, [box4]);
useEffect(() => {
  box5Ref.current = box5;        // se actualiza tras cada render
}, [box5]);
useEffect(() => {
  box6Ref.current = box6;        // se actualiza tras cada render
}, [box6]);
useEffect(() => {
  box7Ref.current = box7;        // se actualiza tras cada render
}, [box7]);
useEffect(() => {
  box8Ref.current = box8;        // se actualiza tras cada render
}, [box8]);
useEffect(() => {
       // se actualiza tras cada render
}, [Ranura1]);
// Si dona true, es pot posar a la ranura
 function NoHiHa2respostesARanura1(ElementAEliminar){
    console.log((ElementAEliminar==2 || box2Ref.current.x != positionRef.current.left));
    console.log(box2Ref.current.x + " box2 " + positionRef.current.left);
    return ( ElementAEliminar ==1 || box1Ref.current.x != positionRef.current.left) && (ElementAEliminar==2 ||box2Ref.current.x != positionRef.current.left) && (ElementAEliminar==3 || box3Ref.current.x != positionRef.current.left) && (ElementAEliminar==4 ||box4Ref.current.x !=positionRef.current.left)&& (ElementAEliminar==5 ||box5Ref.current.x !=positionRef.current.left);
 }
  function NoHiHa2respostesARanura2(ElementAEliminar){
  console.log(box2Ref.current.x + " box2 " + positionRef.current.left);
    return ( ElementAEliminar ==1 || box1Ref.current.x != positionRef2.current.left) && (ElementAEliminar==2 ||box2Ref.current.x != positionRef2.current.left) && (ElementAEliminar==3 || box3Ref.current.x != positionRef2.current.left) && (ElementAEliminar==4 ||box4Ref.current.x !=positionRef2.current.left);
 }
   function NoHiHa2respostesARanura3(ElementAEliminar){
  console.log(box2Ref.current.x + " box2 " + positionRef.current.left);
    return ( ElementAEliminar ==1 || box1Ref.current.x != positionRef3.current.left) && (ElementAEliminar==2 ||box2Ref.current.x != positionRef3.current.left) && (ElementAEliminar==3 || box3Ref.current.x != positionRef3.current.left) && (ElementAEliminar==4 ||box4Ref.current.x !=positionRef3.current.left);
 }
   function NoHiHa2respostesARanura4(ElementAEliminar){
  console.log(box2Ref.current.x + " box2 " + positionRef.current.left);
    return ( ElementAEliminar ==1 || box1Ref.current.x != positionRef4.current.left) && (ElementAEliminar==2 ||box2Ref.current.x != positionRef4.current.left) && (ElementAEliminar==3 || box3Ref.current.x != positionRef4.current.left) && (ElementAEliminar==4 ||box4Ref.current.x !=positionRef4.current.left);
 }
 function ComprovarRespostaSequencia(Resposta) {
  console.log("eee");
  playFrom(0);
  const digitos = Resposta
  .toString()                  // "4712"
  .padStart(4, "0")            // asegura 4 caracteres (por si hay ceros a la izquierda)
  .split("")                   // ["4", "7", "1", "2"]
  .map(Number);    
  if(JSON.stringify(digitos) == JSON.stringify(posicioRespostesARanures)){
    console.log("Correcta 👿👿👿👿👿👿👿",JSON.stringify(digitos), JSON.stringify(posicioRespostesARanures));
    haResposCorrectament(prev => !prev); 
    posicioRespostesARanures[0] = 9;
     posicioRespostesARanures[1] = 9;
     posicioRespostesARanures[2] = 9;
      posicioRespostesARanures[3] = 9;
  }
  else{
    console.log("😭😭😭😭😭😭😭😭😭");
    haResposIncorrectament(prev => !prev);

    console.log("😭"+ "Respostes correctes " + digitos + " Respostes de l'usuari "+  posicioRespostesARanures);
  }
 }
  const pan1 = useRef(
    PanResponder.create({
      // Activamos el gesto en cuanto haya movimiento
      onMoveShouldSetPanResponder: () => true,
      onStartShouldSetPanResponder: () => true,
      // Esta función se ejecuta al primer click a arrastrar
      onPanResponderGrant: () => {
        lastPos1.current = box1Ref.current;
           // console.log("comencem1");   
         /*setRespostaAbsolute(prev => {
           // hacemos copia del array previo
           const nuevo = [...prev];
           // invertimos el valor en posición 2
           nuevo[0] = true;
           return nuevo;*
        });*/
      },
      onPanResponderMove: (_, gesture) => {
        // Sumamos el desplazamiento al centro guardado
        setBox1({
          x: lastPos1.current.x + gesture.dx,
          y: lastPos1.current.y + gesture.dy,
        });
       /* console.log("Quadrat1Gesture dx:", gesture.dx);
         console.log("Quadrat1Last pos dx:", lastPos1.current.x, box1.x);*/
      },
      onPanResponderRelease: (_, gesture) => {
        lastPos1.current = box1Ref.current;
        console.log("deixat");
        //console.log("Fi"+lastPos1.current.x, box1.x);

        //Ranura 1
        if(( Math.pow(box1Ref.current.x -positionRef.current.left, 2) +Math.pow(box1Ref.current.y - positionRef.current.top + SCREEN_W*0.21/2, 2))<distanciaARanura){ 
          //Puede sumarle a position el valor que sea que el console.log del useEffect siempre me da el mismo número
          const position = positionRef.current.left;
            if(NoHiHa2respostesARanura1(1)){
              setBox1({
              x:positionRef.current.left,
              y:positionRef.current.top,
              });
            }
          console.log("🐯✅1position"+positionRef.current.left, positionRef.current.top, box1.y);
          console.log("🐯✅RAnura cumpleix1 "+box1Ref.current.y, positionRef.current.top);
          posicioRespostesARanures[0] =1;

        }
        else{
          if(posicioRespostesARanures[0] ==1){
            posicioRespostesARanures[0] =0;
          }
          console.log("🐯❌RAnura no cumpleix1"+(box1Ref.current.x- positionRef.current.left),box1Ref.current.x,positionRef.current.left);
          console.log("🐯❌RAnura no cumpleix1"+(box1Ref.current.x- positionRef.current.left),box1Ref.current.x,positionRef.current.left);
         
          console.log("🐯❌box1ref.y",box1Ref.current.y, positionRef.current.top)
          console.log("🐯❌distancia"+Math.pow(box1Ref.current.x -positionRef.current.left, 2) +"a a "+Math.pow(box1Ref.current.y - positionRef.current.top , 2))
        }

        //Ranura 2
        if(( Math.pow(box1Ref.current.x -positionRef2.current.left, 2) +Math.pow(box1Ref.current.y - positionRef2.current.top , 2))<distanciaARanura){ 
          if(NoHiHa2respostesARanura2(1)){ 
            setBox1({
            x:positionRef2.current.left,
            y:positionRef2.current.top ,
          });
        }
        posicioRespostesARanures[1] =1;
        console.log("🙅‍♂️ ✅positionReftopileft"+positionRef2.current.left, positionRef2.current.top);
        console.log("🙅‍♂️ ✅RAnura cumpleix2"+Ranura1.current.x, Ranura1.current.y);
        }
        else{
          if(posicioRespostesARanures[1] ==1){
            posicioRespostesARanures[1] =0;
          }
        console.log("🙅‍♂️ ❌RAnura no cumpleix2 "+(box1Ref.current.y- positionRef2.current.top),box1Ref.current.x,positionRef2.current.top);
      }

      //Ranura 3
       if(( Math.pow(box1Ref.current.x -positionRef3.current.left, 2) +Math.pow(box1Ref.current.y - positionRef3.current.top , 2))<distanciaARanura){ 
        if(NoHiHa2respostesARanura3(1)){ 
          setBox1({
            x:positionRef3.current.left,
            y:positionRef3.current.top -ConstantsStatusBarHeight ,
          });
        }
        posicioRespostesARanures[2] =1;
        console.log("Ⓜ️ ✅positionReftopileft"+positionRef3.current.left, positionRef3.current.top);
        console.log("Ⓜ️ ✅RAnura cumpleix3"+Ranura1.current.x, Ranura1.current.y);
        }
        else{
            if(posicioRespostesARanures[2] ==1){
            posicioRespostesARanures[2] =0;
          }
        console.log("Ⓜ️ ❌RAnura no cumpleix3"+(box1Ref.current.x- positionRef2.current.left-BOX_SIZE*0.5),box1Ref.current.x,positionRef.current.top);
      }

      //Ranura 4
       if(( Math.pow(box1Ref.current.x -positionRef4.current.left, 2) +Math.pow(box1Ref.current.y - positionRef4.current.top , 2))<distanciaARanura){ 
        if(NoHiHa2respostesARanura4(1)){ 
          setBox1({
            x:positionRef4.current.left,
            y:positionRef4.current.top ,
          });
        }
          posicioRespostesARanures[3] =1;
        console.log("©️ ✅positionReftopileft"+positionRef4.current.left, positionRef4.current.top);
        console.log("©️ ✅RAnura cumpleix4 "+Ranura1.current.x, Ranura1.current.y);
        }
        else{
          if(posicioRespostesARanures[3] ==1){
            posicioRespostesARanures[3] =0;
          }
        console.log("©️ ❌ Pan1 RAnura4 no cumpleix "+(box1Ref.current.x- positionRef4.current.left),box1Ref.current.x,positionRef4.current.top);
      }
       console.log("---------------------------------Fi Pan1------------------------- "); 
      
    },
    })
  ).current;

  const pan2 = useRef(
    PanResponder.create({
      // Activamos el gesto en cuanto haya movimiento
      onMoveShouldSetPanResponder: () => true,
      onStartShouldSetPanResponder: () => true,
      // Esta función se ejecuta al primer click a arrastrar
      onPanResponderGrant: () => {
        lastPos2.current = box2Ref.current;
           // console.log("comencem1");   
         /*setRespostaAbsolute(prev => {
           // hacemos copia del array previo
           const nuevo = [...prev];
           // invertimos el valor en posición 2
           nuevo[0] = true;
           return nuevo;*
        });*/
      },
      onPanResponderMove: (_, gesture) => {
        // Sumamos el desplazamiento al centro guardado
        setBox2({
          x: lastPos2.current.x + gesture.dx,
          y: lastPos2.current.y + gesture.dy,
        });
       /* console.log("Quadrat1Gesture dx:", gesture.dx);
         console.log("Quadrat1Last pos dx:", lastPos1.current.x, box1.x);*/
      },
      onPanResponderRelease: (_, gesture) => {
        lastPos2.current = box2Ref.current;
        console.log("deixat");
        //console.log("Fi"+lastPos1.current.x, box1.x);

        //Ranura 1
        if(( Math.pow(box2Ref.current.x -positionRef.current.left, 2) +Math.pow(box2Ref.current.y - positionRef.current.top , 2))<distanciaARanura){ 
          //Puede sumarle a position el valor que sea que el console.log del useEffect siempre me da el mismo número
          const position = positionRef.current.left;
          if(NoHiHa2respostesARanura1(2)){
          setBox2({
          x:position,
          y:positionRef.current.top  ,

        });
        }
        posicioRespostesARanures[0] =2;
        console.log("🐯 ✅ Pan2 RAnura1 1position"+positionRef.current.left, positionRef.current.top);
        console.log("🐯 ✅ Pan2 RAnura1 RAnura cumpleix1 "+box1.x, position);
        }
        else{
            if(posicioRespostesARanures[0] ==2){
            posicioRespostesARanures[0] =0;
          }
        console.log("🐯 ❌ Pan2 RAnura1 no cumpleix1"+(box2Ref.current.x- positionRef.current.left),box2Ref.current.x,positionRef.current.left);
        console.log("🐯 ❌ Pan2 RAnura1 box2ref.y"+box2Ref.current.y, positionRef.current.top)
        console.log("🐯 ❌ Pan2 RAnura1 distancia"+Math.pow(box2Ref.current.x -positionRef.current.left, 2) +"a a "+Math.pow(box2Ref.current.y - positionRef.current.top , 2))
        console.log(" ");  
      }

        //Ranura 2
        if(( Math.pow(box2Ref.current.x -positionRef2.current.left, 2) +Math.pow(box2Ref.current.y - positionRef2.current.top , 2))<distanciaARanura){ 
          if(NoHiHa2respostesARanura2(2)){
            setBox2({
              x:positionRef2.current.left,
              y:positionRef.current.top  ,
            });
          }
              posicioRespostesARanures[1] =2;
        console.log("🙅‍♂️  ✅ Pan2 Ranura2 positionReftopileft "+box2Ref.current.y, positionRef2.current.top);
        console.log("🙅‍♂️  ✅ Pan2 Ranura2 cumpleix2 "+Ranura1.current.x, Ranura1.current.y);
        }
        else{
            if(posicioRespostesARanures[1] ==2){
            posicioRespostesARanures[1] =0;
          }
        console.log("🙅‍♂️ ❌ Pan2 Ranura2 no cumpleix2 "+(box1Ref.current.x- positionRef2.current.left-BOX_SIZE*0.5),box1Ref.current.x,positionRef.current.top);
        console.log(". "); 
      }

      //Ranura 3
       if(( Math.pow(box2Ref.current.x -positionRef3.current.left, 2) +Math.pow(box2Ref.current.y - positionRef3.current.top , 2))<distanciaARanura){ 
        if(NoHiHa2respostesARanura3(2)){   
          setBox2({
            x:positionRef3.current.left,
            y:positionRef3.current.top   ,
          });
        }
        posicioRespostesARanures[2] =2;
        console.log("Ⓜ️ ✅ Pan2 Ranura3 positionReftopileft "+positionRef3.current.left, positionRef3.current.top);
        console.log("Ⓜ️ ✅ Pan2 Ranura3 cumpleix3 "+Ranura1.current.x, Ranura1.current.y);
        }
        else{
            if(posicioRespostesARanures[2] ==2){
            posicioRespostesARanures[2] =0;
          }
        console.log("Ⓜ️ ❌ Pan2 RAnura3 no cumpleix3 "+(box1Ref.current.x- positionRef2.current.left-BOX_SIZE*0.5),box1Ref.current.x,positionRef.current.top);
        console.log(" "); 
      }

      //Ranura 4
       if(( Math.pow(box2Ref.current.x -positionRef4.current.left, 2) +Math.pow(box2Ref.current.y - positionRef4.current.top , 2))<distanciaARanura){ 
        if(NoHiHa2respostesARanura4(2)){ 
          setBox2({
            x:positionRef4.current.left,
            y:positionRef4.current.top  ,
          });
        }
        posicioRespostesARanures[3] =2;
        console.log("©️✅ Pan2 Ranura 4 positionRef Left/Top "+positionRef4.current.left, positionRef4.current.top);
        console.log("©️✅ Pan2 RAnura 4 cumpleix4 "+Ranura1.current.x, Ranura1.current.y);
        }
        else{
            if(posicioRespostesARanures[3] ==2){
            posicioRespostesARanures[3] =0;
          }
        console.log("©️ ❌ Pan2 RAnura4 no cumpleix4 "+(box1Ref.current.x- positionRef4.current.left),box1Ref.current.x,positionRef4.current.top);
      
      }
        console.log("---------------------------------Fi Pan2------------------------- "); 
      
    },
    })
  ).current;
  const pan3 = useRef(
    PanResponder.create({
      // Activamos el gesto en cuanto haya movimiento
      onMoveShouldSetPanResponder: () => true,
      onStartShouldSetPanResponder: () => true,
      // Esta función se ejecuta al primer click a arrastrar
      onPanResponderGrant: () => {
        lastPos3.current = box3Ref.current;
           // console.log("comencem1");   
         /*setRespostaAbsolute(prev => {
           // hacemos copia del array previo
           const nuevo = [...prev];
           // invertimos el valor en posición 2
           nuevo[0] = true;
           return nuevo;*
        });*/
      },
      onPanResponderMove: (_, gesture) => {
        // Sumamos el desplazamiento al centro guardado
    
        setBox3({
          x: lastPos3.current.x + gesture.dx,
          y: lastPos3.current.y + gesture.dy,
        });
       /* console.log("Quadrat1Gesture dx:", gesture.dx);
         console.log("Quadrat1Last pos dx:", lastPos1.current.x, box1.x);*/
      },
      onPanResponderRelease: (_, gesture) => {
        lastPos3.current = box3Ref.current;
        console.log("S'ha deixat la resposta 3 ");
        //console.log("Fi"+lastPos1.current.x, box1.x);

        //Ranura 1
        if(( Math.pow(box3Ref.current.x -positionRef.current.left, 2) +Math.pow(box3Ref.current.y - positionRef.current.top , 2))<distanciaARanura){ 
          //Puede sumarle a position el valor que sea que el console.log del useEffect siempre me da el mismo número
          const position = positionRef.current.left;
          if(NoHiHa2respostesARanura1(3)){
            setBox3({
            x:position,
            y:positionRef.current.top ,
          });
        }
        posicioRespostesARanures[0] =3;
        console.log("🐯✅ 1position "+positionRef.current.left, positionRef.current.top);
        console.log("🐯✅ RAnura cumpleix1 "+box1.x, position);
        }
        else{
            if(posicioRespostesARanures[0] ==3){
            posicioRespostesARanures[0] =0;
          }
        console.log("🐯❌ RAnura no cumpleix1 "+(box1Ref.current.x- positionRef.current.left),box1Ref.current.x,positionRef.current.left);
        console.log("🐯❌ box1ref.y "+box1Ref.current.y)
        console.log("🐯❌ distancia "+Math.pow(box1Ref.current.x -positionRef.current.left, 2) +"a a "+Math.pow(box1Ref.current.y - positionRef.current.top , 2))
        }

        //Ranura 2
        if(( Math.pow(box3Ref.current.x -positionRef2.current.left, 2) +Math.pow(box3Ref.current.y - positionRef2.current.top , 2))<distanciaARanura){ 
          if(NoHiHa2respostesARanura2(3)){   
            setBox3({
            x:positionRef2.current.left,
            y:positionRef2.current.top  ,
            });
          }
          
        posicioRespostesARanures[1] =3;
        console.log("🙅‍♂️ ✅ positionReftopileft "+positionRef2.current.left, positionRef2.current.top);
        console.log("🙅‍♂️ ✅ RAnura cumpleix2 "+Ranura1.current.x, Ranura1.current.y);
        }
        else{
            if(posicioRespostesARanures[1] ==3){
            posicioRespostesARanures[1] =0;
          }
        console.log("🙅‍♂️ ❌ RAnura no cumpleix2 "+(box1Ref.current.x- positionRef2.current.left-BOX_SIZE*0.5),box1Ref.current.x,positionRef.current.top);
      }

      //Ranura 3
       if(( Math.pow(box3Ref.current.x -positionRef3.current.left, 2) +Math.pow(box3Ref.current.y - positionRef3.current.top , 2))<distanciaARanura){ 
        if(NoHiHa2respostesARanura3(3)){ 
          setBox3({
            x:positionRef3.current.left,
            y:positionRef3.current.top ,
          });
        }
        posicioRespostesARanures[2] =3;
        console.log("Ⓜ️ ✅  .positionReftopileft "+box3Ref.current.y, positionRef3.current.top);
        console.log("Ⓜ️ ✅  .RAnura cumpleix3 "+Ranura1.current.x, Ranura1.current.y);
        }
        else{
          if(posicioRespostesARanures[2] ==3){
            posicioRespostesARanures[2] =0;
          }
        console.log("Ⓜ️ ❌  .Pan2RAnura no cumpleix3 "+(box1Ref.current.x- positionRef2.current.left-BOX_SIZE*0.5),box1Ref.current.x,positionRef.current.top);
      }

      //Ranura 4
       if(( Math.pow(box3Ref.current.x -positionRef4.current.left, 2) +Math.pow(box3Ref.current.y - positionRef4.current.top , 2))<distanciaARanura){ 
        if(NoHiHa2respostesARanura4(3)){  
          setBox3({
            x:positionRef4.current.left,
            y:positionRef4.current.top ,
          });
        }
        if(posicioRespostesARanures[3] ==3){
            posicioRespostesARanures[3] =0;
        }
        posicioRespostesARanures[3] =3;
        console.log("©️✅ Pan3 positionRef4 top/left "+box4Ref.current.y, positionRef4.current.top);
        console.log("©️✅ Pan3 RAnura4 cumpleix "+Ranura1.current.x, Ranura1.current.y);
        }
        else{
        
        console.log("©️❌ Pan3 RAnura4 no cumpleix "+box4Ref.current.y,positionRef4.current.top);
        console.log("©️❌ Pan3 RAnura4 no cumpleix "+(box1Ref.current.x- positionRef4.current.left),box1Ref.current.x,positionRef4.current.top);
      }
        console.log("---------------------------------Fi Pan3------------------------- "); 
    },
    })
  ).current;
    const pan4 = useRef(
    PanResponder.create({
      // Activamos el gesto en cuanto haya movimiento
      onMoveShouldSetPanResponder: () => true,
      onStartShouldSetPanResponder: () => true,
      // Esta función se ejecuta al primer click a arrastrar
      onPanResponderGrant: () => {
        lastPos4.current = box4Ref.current;
           // console.log("comencem1");   
         /*setRespostaAbsolute(prev => {
           // hacemos copia del array previo
           const nuevo = [...prev];
           // invertimos el valor en posición 2
           nuevo[0] = true;
           return nuevo;*
        });*/
      },
      onPanResponderMove: (_, gesture) => {
        // Sumamos el desplazamiento al centro guardado
        setBox4({
          x: lastPos4.current.x + gesture.dx,
          y: lastPos4.current.y + gesture.dy,
        });
               
       /* console.log("Quadrat1Gesture dx:", gesture.dx);
         console.log("Quadrat1Last pos dx:", lastPos1.current.x, box1.x);*/
      },
      onPanResponderRelease: (_, gesture) => {
        lastPos4.current = box4Ref.current;
        console.log("deixat");
        //console.log("Fi"+lastPos1.current.x, box1.x);

        //Ranura 1
        if(( Math.pow(box4Ref.current.x -positionRef.current.left, 2) +Math.pow(box4Ref.current.y - positionRef.current.top , 2))<distanciaARanura){ 
          //Puede sumarle a position el valor que sea que el console.log del useEffect siempre me da el mismo número
          const position = positionRef.current.left;
          if(NoHiHa2respostesARanura1(4)){
            setBox4({
              x:position,
              y:positionRef.current.top  ,
            });
          }
           posicioRespostesARanures[0] =4;
          console.log("🐯 ✅ 1position "+positionRef.current.left, positionRef.current.top);
          console.log("🐯 ✅ RAnura cumpleix1 "+box1.x, position);
        }
        else{
            if(posicioRespostesARanures[0] ==4){
            posicioRespostesARanures[0] =0;
          }
          console.log("🐯 ❌ RAnura no cumpleix1 "+(box1Ref.current.x- positionRef.current.left),box1Ref.current.x,positionRef.current.left);
          console.log("🐯 ❌ box4ref.y ",box1Ref.current.y,positionRef4.current.top)
          console.log("🐯 ❌ distancia "+Math.pow(box1Ref.current.x -positionRef.current.left, 2) +"a a "+Math.pow(box1Ref.current.y - positionRef.current.top , 2))
        }

        //Ranura 2
        if(( Math.pow(box4Ref.current.x -positionRef2.current.left, 2) +Math.pow(box4Ref.current.y - positionRef2.current.top , 2))<distanciaARanura){ 
          if(NoHiHa2respostesARanura2(4)){
            setBox4({
            x:positionRef2.current.left,
            y:positionRef2.current.top  ,
            });
          }
            posicioRespostesARanures[1] =4;
        console.log("positionReftopileft "+positionRef2.current.left, positionRef2.current.top);
        console.log("RAnura cumpleix2 "+Ranura1.current.x, Ranura1.current.y);
        }
        else{
            if(posicioRespostesARanures[1] ==4){
            posicioRespostesARanures[1] =0;
          }
        console.log("❌RAnura no cumpleix2 "+(box1Ref.current.x- positionRef2.current.left-BOX_SIZE*0.5),box1Ref.current.x,positionRef.current.top);
      }
      //Ranura 3
      if(( Math.pow(box4Ref.current.x -positionRef3.current.left, 2) +Math.pow(box4Ref.current.y - positionRef3.current.top , 2))<distanciaARanura){ 
        if(NoHiHa2respostesARanura3(4)){
          setBox4({
            x:positionRef3.current.left,
            y:positionRef3.current.top  ,
          });
        }
          posicioRespostesARanures[2] =4;
        console.log("Ⓜ️ ✅positionReftopileft "+positionRef3.current.left, positionRef3.current.top);
        console.log("Ⓜ️ ✅RAnura cumpleix3 "+Ranura1.current.x, Ranura1.current.y);
      }
      else{
          if(posicioRespostesARanures[2] ==4){
            posicioRespostesARanures[2] =0;
          }
        console.log("Ⓜ️ ❌Pan2RAnura no cumpleix3 "+(box1Ref.current.x- positionRef2.current.left-BOX_SIZE*0.5),box1Ref.current.x,positionRef.current.top);
      }

      //Ranura 4
       if(( Math.pow(box4Ref.current.x -positionRef4.current.left, 2) +Math.pow(box4Ref.current.y - positionRef4.current.top , 2))<distanciaARanura){ 
        if(NoHiHa2respostesARanura4(4)){
          setBox4({
            x:positionRef4.current.left,
            y:positionRef4.current.top  ,
          });
        }
          posicioRespostesARanures[3] =4;
        console.log("©️ ✅Pan4 positionRef Left/Top "+positionRef4.current.left, positionRef4.current.top);
        console.log("©️ ✅Pan4 RAnura cumpleix4 "+Ranura1.current.x, Ranura1.current.y);
        }
        else{
          if(posicioRespostesARanures[3] ==4){
            posicioRespostesARanures[3] =0;
          }
          console.log("©️ ❌Pan4 RAnura no cumpleix4 ",box4Ref.current.y, positionRef4.current.top);
      
          console.log("©️ ❌Pan4 RAnura no cumpleix4 "+(box1Ref.current.x- positionRef4.current.left),box1Ref.current.x,positionRef4.current.top);
      }
        console.log("---------------------------------Fi Pan4------------------------- "); 
    }
    }),
  ).current;
  const pan5 = useRef(
  PanResponder.create({
    // Activamos el gesto en cuanto haya movimiento
    onMoveShouldSetPanResponder: () => true,
    onStartShouldSetPanResponder: () => true,
    // Esta función se ejecuta al primer click a arrastrar
    onPanResponderGrant: () => {
      lastPos5.current = box5Ref.current;
      
         // console.log("comencem5");   
       /*setRespostaAbsolute(prev => {
         const nuevo = [...prev];
         nuevo[0] = true;
         return nuevo;
      });*/
    },
    onPanResponderMove: (_, gesture) => {
      setBox5({
        x: lastPos5.current.x + gesture.dx,
        y: lastPos5.current.y + gesture.dy,
      });
      console.log("S'ha començat a moure la resposta 5 ", box5Ref.current);
      /* console.log("Quadrat5Gesture dx:", gesture.dx);
         console.log("Quadrat5Last pos dx:", lastPos5.current.x, box5.x);*/
    },
    onPanResponderRelease: (_, gesture) => {
      lastPos5.current = box5Ref.current;
      console.log("deixat", box5Ref.current);

      // Ranura 1
      if ((Math.pow(box5Ref.current.x - positionRef.current.left, 2) +
           Math.pow(box5Ref.current.y +ajusteCordenadasYfila2 - positionRef.current.top , 2)) < distanciaARanura) {
        const position = positionRef.current.left;
        if (NoHiHa2respostesARanura1(5)) {
          setBox5({
            x: positionRef.current.left,
            y: positionRef.current.top-ajusteCordenadasYfila2,
          });
        }
        console.log("🐯✅5position" + positionRef.current.left, positionRef.current.top, box5.y);
        console.log("🐯✅RAnura cumpleix1 " + box5Ref.current.y, positionRef.current.top);
        posicioRespostesARanures[0] = 5;
      } else {
        if (posicioRespostesARanures[0] == 5) {
          posicioRespostesARanures[0] = 0;
        }
        console.log("🐯❌RAnura no cumpleix1 " + (box5Ref.current.x - positionRef.current.left), box5Ref.current.x, positionRef.current.left, (Math.pow(box5Ref.current.x - positionRef.current.left, 2) +
           Math.pow(box5Ref.current.y +ajusteCordenadasYfila2 - positionRef.current.top , 2)));
        console.log("🐯❌box5ref.y", box5Ref.current.y  +ajusteCordenadasYfila2, positionRef.current.top);
      }

      // Ranura 2
      if ((Math.pow(box5Ref.current.x - positionRef2.current.left, 2) +
           Math.pow(box5Ref.current.y +ajusteCordenadasYfila2 - positionRef2.current.top, 2)) < distanciaARanura) {
        if (NoHiHa2respostesARanura2(5)) {
          setBox5({
            x: positionRef2.current.left,
            y: positionRef2.current.top-ajusteCordenadasYfila2,
          });
        }
        posicioRespostesARanures[1] = 5;
        console.log("🙅‍♂️ ✅positionReftopileft" + positionRef2.current.left, positionRef2.current.top);
      } else {
        if (posicioRespostesARanures[1] == 5) {
          posicioRespostesARanures[1] = 0;
        }
        console.log("🙅‍♂️ ❌RAnura no cumpleix2 " + (box5Ref.current.y - positionRef2.current.top), box5Ref.current.x, positionRef2.current.top);
      }

      // Ranura 3
      if ((Math.pow(box5Ref.current.x - positionRef3.current.left, 2) +
           Math.pow(box5Ref.current.y +ajusteCordenadasYfila2 - positionRef3.current.top, 2)) < distanciaARanura) {
        if (NoHiHa2respostesARanura3(5)) {
          setBox5({
            x: positionRef3.current.left,
            y: positionRef3.current.top -ajusteCordenadasYfila2,
          });
        }
        posicioRespostesARanures[2] = 5;
        console.log("Ⓜ️ ✅positionReftopileft" + positionRef3.current.left, positionRef3.current.top);
      } else {
        if (posicioRespostesARanures[2] == 5) {
          posicioRespostesARanures[2] = 0;
        }
        console.log("Ⓜ️ ❌RAnura no cumpleix3 " + (box5Ref.current.x - positionRef2.current.left - BOX_SIZE * 0.5), box5Ref.current.x, positionRef.current.top);
      }

      // Ranura 4
      if ((Math.pow(box5Ref.current.x - positionRef4.current.left, 2) +
           Math.pow(box5Ref.current.y +ajusteCordenadasYfila2 - positionRef4.current.top, 2)) < distanciaARanura) {
        if (NoHiHa2respostesARanura4(5)) {
          setBox5({
            x: positionRef4.current.left,
            y: positionRef4.current.top-ajusteCordenadasYfila2,
          });
        }
        posicioRespostesARanures[3] = 5;
        console.log("©️ ✅positionReftopileft" + positionRef4.current.left, positionRef4.current.top);
      } else {
        if (posicioRespostesARanures[3] == 5) {
          posicioRespostesARanures[3] = 0;
        }
        console.log("©️ ❌ Pan5 RAnura4 no cumpleix " + (box5Ref.current.x  - positionRef4.current.left), box5Ref.current.x, positionRef4.current.top);
      }

      console.log("---------------------------------Fi Pan5------------------------- "); 
    },
  })
).current;
  // ------------------------ PanResponder cuadrado 2 --------------------------
  // --------------------------------------------------------------------------
  // Vista: SVG para la línea + dos <View> absolutas como cuadrados
  // --------------------------------------------------------------------------
  return (
    <View style={styles.container}>
        {/* Títol pregunta */}
       <View>
          <Text style={styles.title}>
            {informacioPregunta.title}
          </Text>
        </View>
    <Video
          ref={video}
          source={require("./hackerssss.mp4")} // ✅ local y estable
          resizeMode={ResizeMode.CONTAIN}
          isLooping={false}
          shouldPlay        // controla play/pause con ref si hace falta
          usePoster={false} // evita flashes entre estados
          onReadyForDisplay={onReadyForDisplay}
          onPlaybackStatusUpdate={onPlaybackStatusUpdate}
          progressUpdateIntervalMillis={300} // menos “ruido” de updates
          style={styles.video}
        />

        {/*Inici Respostes */ }
       
        {/*Fi Respostes */ }
        {/*Ranures */ }
        <View style={[styles.espaisbuits]}>
            <View style={styles.answercontainer}>
              <View 
                 ref={contenidorResposta1}
                {...pan1.panHandlers}
                style={[styles.slot,                
                {left:DistanciaRespostesarray[0]}         
              ]} />
               
              <View ref={contenidorResposta2} style={[styles.slot,{left:DistanciaRespostesarray[1]}]}><Text style={[{color:'white', textAlign:'center', fontSize:24, marginTop:3, color:'#d1d5db' }]}></Text></View>
              <View ref={contenidorResposta3} style={[styles.slot,{left:DistanciaRespostesarray[2]}]}/>
              <View ref={contenidorResposta4} style={[styles.slot,{left:DistanciaRespostesarray[3]}]}/>
            </View>
        </View>
         <View style={[styles.contenidorrespostes,{top:SCREEN_H*0.01}]}>
          {/*Resposta 1 */}
          <View style={{zIndex:1000}}>
            <View {...pan1.panHandlers} style={[styles.box,styles.Ranura,{left:box1.x , top: box1.y ,backgroundColor: 'white',zIndex: 400,},]}>
                <Text style={styles.textBox}>
                  Creating short an easy to remember passwords 
                </Text>
            </View>
            <View style={[styles.box,styles.Ranura,
                {
                  left:box1.x,
                  top: box1.y +4,
                  backgroundColor:ombra,
                  zIndex: 300,
                },
              ]}
            >
                <Text style={styles.textBox}>
                  Creating short an easy to remember passwords s
                </Text>
            </View>
          </View>
          {/* Resposta 2 */}
          <View {...pan2.panHandlers} style={{zIndex:1000}}>
            <View style={[styles.box,styles.Ranura,{left:box2.x , top: box2.y ,backgroundColor: 'white',zIndex: 400,},]}>
                <Text style={styles.textBox}>
                  {informacioPregunta.resposta2}
                </Text>
            </View>
            <View style={[styles.box,styles.Ranura,
                {
                  left:box2.x,
                  top: box2.y +4,
                  backgroundColor: ombra,
                  zIndex: 300,
                },
              ]}
            >
                <Text style={styles.textBox}>
                  {informacioPregunta.resposta2}
                </Text>
            </View>
          </View>
           {/* Resposta 3 */}
          <View {...pan3.panHandlers} style={{zIndex:1000}}>
            <View style={[styles.box,styles.Ranura,{left:box3.x , top: box3.y ,backgroundColor: 'white',zIndex: 400,},]}>
                <Text style={styles.textBox}>
                  {informacioPregunta.resposta3}              
                </Text>
            </View>
            <View style={[styles.box,styles.Ranura,
                {
                  left:box3.x,
                  top: box3.y +4,
                  backgroundColor: ombra,
                  zIndex: 300,
                },
              ]}
            >
                <Text style={styles.textBox}>
                  {informacioPregunta.resposta3}              
                </Text>
            </View>
          </View>
            {/* Resposta 4 */}
          <View {...pan4.panHandlers} style={{zIndex:1000}}>
            <View style={[styles.box,styles.Ranura,{left:box4.x , top: box4.y ,backgroundColor: 'white',zIndex: 400,},]}>
                <Text style={styles.textBox}>
                  {informacioPregunta.resposta4}
                </Text>
            </View>
            <View style={[styles.box,styles.Ranura,
                {
                  left:box4.x,
                  top: box4.y +4,
                  backgroundColor: ombra,
                  zIndex: 300,
                },
              ]}
            >
                <Text style={styles.textBox}>
                  {informacioPregunta.resposta4}
                </Text>
            </View>
          </View>
        </View>
         <View style={styles.contenidorrespostes}>
          {/*Resposta 1 */}
          <View style={{zIndex:1000}}>
            <View {...pan5.panHandlers} style={[styles.box,styles.Ranura,{left:box5.x , top: box5.y ,backgroundColor: 'white',zIndex: 400,},]}>
                <Text style={styles.textBox}>
                  {informacioPregunta.resposta1}
                </Text>
            </View>
            <View style={[styles.box,styles.Ranura,
                {
                  left:box5.x,
                  top: box5.y +4,
                  backgroundColor: ombra,
                  zIndex: 300,
                },
              ]}
            >
                <Text style={styles.textBox}>
                   Use the same password on everywhere
                </Text>
            </View>
          </View>
          {/* Resposta 2 */}
          <View {...pan2.panHandlers} style={{zIndex:1000}}>
            <View style={[styles.box,styles.Ranura,{left:box2.x , top: box2.y ,backgroundColor: 'white',zIndex: 400,},]}>
                <Text style={styles.textBox}>
                  {informacioPregunta.resposta2}
                </Text>
            </View>
            <View style={[styles.box,styles.Ranura,
                {
                  left:box2.x,
                  top: box2.y +4,
                  backgroundColor: ombra,
                  zIndex: 300,
                },
              ]}
            >
                <Text style={styles.textBox}>
                  {informacioPregunta.resposta2}
                </Text>
            </View>
          </View>
           {/* Resposta 3 */}
          <View {...pan3.panHandlers} style={{zIndex:1000}}>
            <View style={[styles.box,styles.Ranura,{left:box3.x , top: box3.y ,backgroundColor: 'white',zIndex: 400,},]}>
                <Text style={styles.textBox}>
                  Actually, 2FA is not the best option           
                </Text>
            </View>
            <View style={[styles.box,styles.Ranura,
                {
                  left:box3.x,
                  top: box3.y +4,
                  backgroundColor: ombra,
                  zIndex: 300,
                },
              ]}
            >
                <Text style={styles.textBox}>
                  {informacioPregunta.resposta3}              
                </Text>
            </View>
          </View>
            {/* Resposta 4 */}
          <View {...pan4.panHandlers} style={{zIndex:1000}}>
            <View style={[styles.box,styles.Ranura,{left:box4.x , top: box4.y ,backgroundColor: 'white',zIndex: 400,},]}>
                <Text style={styles.textBox}>
                 Publish your information on social media
                </Text>
            </View>
            <View style={[styles.box,styles.Ranura,
                {
                  left:box4.x,
                  top: box4.y +4,
                  backgroundColor: ombra,
                  zIndex: 300,
                },
              ]}
            >
                <Text style={styles.textBox}>
                  {informacioPregunta.resposta4}
                </Text>
            </View>
          </View>
        </View>

         <TouchableOpacity style={{zIndex:1000,
           width:SCREEN_W, height:70,}} onPress={() => {ComprovarRespostaSequencia(informacioPregunta.comprovacio)}}>
            <View style={[styles.butoCorregir,{left:SCREEN_W*0.05 , top:SCREEN_H*0.01,backgroundColor: '#8afa9d',zIndex: 400,},]}>
                <Text style={styles.textButoCorregir}>
                  Check       
                </Text>
            </View>
            <View style={[styles.butoCorregir,
                {
                  left:SCREEN_W*0.05,
                  top: SCREEN_H*0.01 +4,
                  backgroundColor: '#3CB44C',
                  zIndex: 300,
                },]}>
                <Text style={styles.textButoCorregir}>
                  Check         
                </Text>  
            </View>
          </TouchableOpacity>

    </View>
  );
}
MiComponente.propTypes = {
  informacioPregunta: PropTypes.shape({
    title: PropTypes.string.isRequired,
    resposta1: PropTypes.string.isRequired,
    resposta2: PropTypes.string.isRequired,
    resposta3: PropTypes.string.isRequired,
    resposta4: PropTypes.string.isRequired,
    comprovacio: PropTypes.string.isRequired,
}),
  
};
// ------------------------------ Estilos clásicos ------------------------------
const styles = StyleSheet.create({
  container: {
    flex:1,
    backgroundColor: Colors.FonsDark0,
    position: 'relative',
    
    height: SCREEN_H,
  },
   video: {
     width: '100%', 
     height: 170,

     },
    title: {
    fontSize: 28,
    letterSpacing:-1.1,
    fontFamily:'Rubik-BlackBo',
    marginBottom: SCREEN_H*0.005 + ConstantsStatusBarHeight,
    top: 0,
    marginTop:SCREEN_H*0.005 + ConstantsStatusBarHeight,
    color:'white',
    width:SCREEN_W*0.95,
    left:SCREEN_W*0.025,
    textAlign: 'center',

  },
  positionabsolute: {
    position: 'absolute',
  
  },
  iniciarVideo:{
    backgroundColor:'red',
    width:'100%',
    height:80,
  },
  positionrelative: {
    position: 'relative',
    backgroundColor: 'red',
  },
  contenidorrespostes: {

    width:SCREEN_W,
    top:0,
    position:'relative',
    left:2,

    height:80,
  },
   slot: {
    width: SCREEN_W*0.201,                 // Ancho relativo al contenedor
    height:SCREEN_W*0.18,                   // Alto según CSS
    backgroundColor:'#272730' ,  // Color de fondo
    borderWidth: 2,    
    position: 'absolute', // Posición absoluta  
    marginHorizontal:3,         // Grosor de borde
    borderColor: '#5a5a67',          // Color de borde
    borderRadius: 4,              // Radio de borde
  },
  answercontainer: {
      display: 'flex',
      flexDirection: 'row',
      width:SCREEN_W*1,

      justifyContent: 'center',
   
      marginBottom: 30,
   
  },
  absoluteFill:{
      zIndex:100,
  },
  optionText:{
    color:'white',
     textAlign:'center',
     width:'100%', 
    letterSpacing:-0.5, 
    fontFamily:'Rubik-Black'
  },
  espaisbuits: {
    width:SCREEN_W,
    height:SCREEN_H*0.10,
   
    alignContent:'center',

    justifyContent:'center',
    top:SCREEN_H*0,
    flexDirection:'row',
  },
   helloTouchable2: {
    textAlign: 'center',
    fontSize: 1,
    position: 'sticky',
    zIndex: 1,
    fontWeight: 'bold',
    color: 'white',
    marginTop: 10,
    backgroundColor: '#88FB98',
    borderRadius:400,
    padding: 5,
    marginLeft: 2,
    marginRight: 2,
   
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    maxWidth: 150,
    height:80,
    shadowColor: '#9a3562',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 1,
    shadowRadius: 1,
    elevation: 3,
  },
  box: {
    position: 'absolute',
    elevation: 5,  
         // sombra Android
    shadowColor: '#000',    // sombra iOS
    shadowOpacity: 0.3,
    width:SCREEN_W*0.20,
    height:SCREEN_W*0.18,
    alignItems:'center',
    borderRadius: 5,
    padding: 9,
    shadowRadius: 4,

},
  butoCorregir: {
    position: 'absolute',
    elevation: 5,  
         // sombra Android
    shadowColor: '#000',    // sombra iOS
    shadowOpacity: 0.3,
    width:SCREEN_W*0.90,
    alignItems:'center',
    borderRadius: 5,
    padding: 10,
    shadowRadius: 4,

},
  textBox:{
        color: '#3CB44C',
    width:SCREEN_W*0.20, 
      letterSpacing:-1.1,
    textAlign:'center',
    fontFamily: 'Rubik-Bold',
    
  
    fontSize: 11,
    
  },
   textButoCorregir:{
        color: 'white',
    width:SCREEN_W*0.3, 
      letterSpacing:-1.1,
    textAlign:'center',
    fontFamily: 'Rubik-Black',
    color:'#3CB44C',
    fontSize: 20,
    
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
  respostaText:{
    color: 'white',
    width:SCREEN_W*0.2, 
    textAlign:'center',
    fontWeight:'bold',
    fontSize: 18,
  },
/* CSS */
 button: {
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 0,
    borderColor: '#E2E8F0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4, // para Android
    padding: 24,
    color: '#1A202C',
    flexDirection: 'row', // equivalente a inline-flex
    fontFamily: 'Inter', // requiere configuración extra en React Native
    height: 56,
    justifyContent: 'center',
    lineHeight: 24,
    width: 'auto', // React Native ignora esto; se adapta al contenido por defecto
    borderRadius: 16,
},
});

export default MiComponente;

/**
 * Ejemplo clásico: dos cuadrados arrastrables unidos por una línea
 * Versión JavaScript – julio 2025
 */

import React, { useRef, useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  PanResponder,
  Dimensions,
  TouchableOpacity,
  Text,
  UIManager,
  findNodeHandle,
} from 'react-native';
import Svg, { Line } from 'react-native-svg';
import { useFonts } from 'expo-font';
import Constants from "expo-constants";
// ----- Constantes “de toda la vida” ------------------------------------------
const { width: SCREEN_W, height: SCREEN_H } = Dimensions.get('window');
const BOX_SIZE = SCREEN_W*0.4;
const ConstantsStatusBarHeight = Constants.statusBarHeight;
const distanciaARanura=5500;
const START_POS_1 = { x: 0, y: SCREEN_H * 0.7};
const START_POS_2 = { x: SCREEN_W * 0.4, y: SCREEN_H * 0.7 };
const Ranura1posinicial = { x: 80, y: 0 };
const Ranura2posinicial = { x: 50, y: 400 };
const Ranura3posinicial = { x: SCREEN_W * 0.3, y: SCREEN_H * 0.9 };
const Ranura4posinicial = { x: SCREEN_W * 0.3, y: SCREEN_H * 0.9 };
const Ranura5posinicial = { x: SCREEN_W * 0.3, y: SCREEN_H * 0.9 };
const Ranura6posinicial = { x: SCREEN_W * 0.3, y: SCREEN_H * 0.9 };
const posicioRespostesARanures = [9,9,9,9];
const MiComponente = ({ informacioPregunta }) =>{
    const [fontsLoaded] = useFonts({
      'Rubik-Bold': require('../../Lato,Rubik/Rubik/static/Rubik-Medium.ttf'),
      'Rubik-Black': require('../../Lato,Rubik/Rubik/static/Rubik-Italic.ttf'),
    });
    function DistanciaRespostes() {
    const respostesposicio = [];
    // El punt inicial es calcula restant la distancia total - 4 vegades el tamany de les respostes - el 6 px de marge entre resposta y com que hi ha el marge esquerra i dreta divideixo entre 2
    respostesposicio[0] = (SCREEN_W -4*SCREEN_W*0.21 -9)/2;
    respostesposicio[1] = (SCREEN_W -4*SCREEN_W*0.21 -9)/2 + SCREEN_W*0.21+3;
    respostesposicio[2] = (SCREEN_W -4*SCREEN_W*0.21 -9)/2 + SCREEN_W*0.42+6;
    respostesposicio[3] = (SCREEN_W -4*SCREEN_W*0.21 -9)/2 + SCREEN_W*0.63+9;    


    return respostesposicio;
  }
  const DistanciaRespostesarray = DistanciaRespostes();
  const AlturaRespostaInicial = SCREEN_H*0.5;
   const contenidorResposta1 = useRef(null);
   const contenidorResposta2 = useRef(null);
   const contenidorResposta3 = useRef(null);
   const contenidorResposta4 = useRef(null);
    const positionRef = useRef({ left: 0, top: 0 });
    const positionRef2 = useRef({ left: 0, top: 0 });
    const positionRef3 = useRef({ left: 0, top: 0 });
    const positionRef4 = useRef({ left: 0, top: 0 });
    const [respostaAbsolute, setRespostaAbsolute] = useState([true, false, false]);
    useEffect(() => {
    const handle = findNodeHandle(contenidorResposta1.current);
    if (handle) {
        UIManager.measureInWindow(handle, (x, y, width, height) => {
          console.log('left (x):', x);
          console.log('top (y):', y);
          console.log('width:', width);
          console.log('height:', height);
          const statusbar = Constants.statusBarHeight + y;
          positionRef.current = { left: x, top: statusbar };
          // Aquí puedes guardar x e y en una variable de estado o ref

        });
      }
    const handle2 = findNodeHandle(contenidorResposta2.current);
    if (handle2) {
        UIManager.measureInWindow(handle2, (x, y, width, height) => {
          console.log('left (x):', x);
          console.log('top (y):', y);
          console.log('width:', width);
          console.log('height:', height);
          const statusbar = Constants.statusBarHeight + y;
          positionRef2.current = { left: x, top: statusbar };
          // Aquí puedes guardar x e y en una variable de estado o ref

        });
      }
    const handle3 = findNodeHandle(contenidorResposta3.current);
    if (handle3) {
        UIManager.measureInWindow(handle3, (x, y, width, height) => {
          console.log('left (x):', x);
          console.log('top (y):', y);
          console.log('width:', width);
          console.log('height:', height);
          const statusbar = Constants.statusBarHeight + y;
          positionRef3.current = { left: x, top: statusbar };
          // Aquí puedes guardar x e y en una variable de estado o ref

        });
      }
    const handle4 = findNodeHandle(contenidorResposta4.current);
    if (handle4) {
        UIManager.measureInWindow(handle4, (x, y, width, height) => {
          console.log('left (x):', x);
          console.log('top (y):', y);
          console.log('width:', width);
          console.log('height:', height);
          const statusbar = Constants.statusBarHeight + y;
          positionRef4.current = { left: x, top: statusbar };
          // Aquí puedes guardar x e y en una variable de estado o ref

        });
      }
  }, []);
  

  // Posición (centro) de cada cuadrado
const lastPos = useRef({ x: 0, y: 0 });
  const [box1, setBox1] = useState({x:DistanciaRespostesarray[0],y:AlturaRespostaInicial});
  const [box2, setBox2] = useState({x:DistanciaRespostesarray[1],y:AlturaRespostaInicial});
  const [box3, setBox3] = useState({x:DistanciaRespostesarray[2],y:AlturaRespostaInicial});
  const [box4, setBox4] = useState({x:DistanciaRespostesarray[3],y:AlturaRespostaInicial});
  const [stateranura1, setStateranura1] = useState(Ranura1posinicial);
  function detectarTeclaPulsada() {
 
  }

// Llamamos a la función para activarla
  detectarTeclaPulsada();
  // Última posición fija antes de empezar a arrastrar
  const lastPos1 = useRef(START_POS_1);
  const lastPos2 = useRef(START_POS_2);
  const lastPos3 = useRef(START_POS_2);
  const lastPos4 = useRef(START_POS_2);

  // ------------------------ PanResponder cuadrado 1 --------------------------
const box1Ref = useRef(START_POS_1);
const box2Ref = useRef(START_POS_2);
const box3Ref = useRef({x:0,y:0});
const box4Ref = useRef(START_POS_2);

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
       // se actualiza tras cada render
}, [Ranura1]);
// Si dona true, es pot posar a la ranura
 function NoHiHa2respostesARanura1(ElementAEliminar){
  console.log((ElementAEliminar==2 ||box2Ref.current.x != positionRef.current.left));
  console.log(box2Ref.current.x + " box2 " + positionRef.current.left);
    return ( ElementAEliminar ==1 || box1Ref.current.x != positionRef.current.left) && (ElementAEliminar==2 ||box2Ref.current.x != positionRef.current.left) && (ElementAEliminar==3 || box3Ref.current.x != positionRef.current.left) && (ElementAEliminar==4 ||box4Ref.current.x !=positionRef.current.left);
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
  const digitos = Resposta
  .toString()                  // "4712"
  .padStart(4, "0")            // asegura 4 caracteres (por si hay ceros a la izquierda)
  .split("")                   // ["4", "7", "1", "2"]
  .map(Number);    
  if(JSON.stringify(digitos) == JSON.stringify(posicioRespostesARanures)){
    console.log("👿👿👿👿👿👿👿");
  }
  else{
    console.log("😭😭😭😭😭😭😭😭😭");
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
        if(( Math.pow(box1Ref.current.x -positionRef.current.left, 2) +Math.pow(box1Ref.current.y - positionRef.current.top , 2))<distanciaARanura){ 
          //Puede sumarle a position el valor que sea que el console.log del useEffect siempre me da el mismo número
          const position = positionRef.current.left;
            if(NoHiHa2respostesARanura1(1)){
              setBox1({
              x:position,
              y:positionRef.current.top -ConstantsStatusBarHeight ,
              });
            }
          console.log("🐯✅1position"+positionRef.current.left, positionRef.current.top);
          console.log("🐯✅RAnura cumpleix1 "+box1.x, position);
          posicioRespostesARanures[0] =1;

        }
        else{
          if(posicioRespostesARanures[0] ==1){
            posicioRespostesARanures[0] =0;
          }
          console.log("🐯❌RAnura no cumpleix1"+(box1Ref.current.x- positionRef.current.left),box1Ref.current.x,positionRef.current.left);
          console.log("🐯❌box1ref.y"+box1Ref.current.y)
          console.log("🐯❌distancia"+Math.pow(box1Ref.current.x -positionRef.current.left, 2) +"a a "+Math.pow(box1Ref.current.y - positionRef.current.top , 2))
        }

        //Ranura 2
        if(( Math.pow(box1Ref.current.x -positionRef2.current.left, 2) +Math.pow(box1Ref.current.y - positionRef2.current.top , 2))<distanciaARanura){ 
          if(NoHiHa2respostesARanura2(1)){ 
            setBox1({
            x:positionRef2.current.left,
            y:positionRef2.current.top -ConstantsStatusBarHeight ,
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
        console.log("🙅‍♂️ ❌RAnura no cumpleix2"+(box1Ref.current.x- positionRef2.current.left-BOX_SIZE*0.5),box1Ref.current.x,positionRef.current.top);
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
            y:positionRef4.current.top -ConstantsStatusBarHeight ,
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
          y:positionRef.current.top -ConstantsStatusBarHeight ,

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
        console.log("🐯 ❌ Pan2 RAnura1 no cumpleix1"+(box1Ref.current.x- positionRef.current.left),box1Ref.current.x,positionRef.current.left);
        console.log("🐯 ❌ Pan2 RAnura1 box1ref.y"+box1Ref.current.y)
        console.log("🐯 ❌ Pan2 RAnura1 distancia"+Math.pow(box1Ref.current.x -positionRef.current.left, 2) +"a a "+Math.pow(box1Ref.current.y - positionRef.current.top , 2))
        console.log(" ");  
      }

        //Ranura 2
        if(( Math.pow(box2Ref.current.x -positionRef2.current.left, 2) +Math.pow(box2Ref.current.y - positionRef2.current.top , 2))<distanciaARanura){ 
          if(NoHiHa2respostesARanura2(2)){
            setBox2({
              x:positionRef2.current.left,
              y:positionRef2.current.top -ConstantsStatusBarHeight ,
            });
          }
              posicioRespostesARanures[1] =2;
        console.log("🙅‍♂️  ✅ Pan2 Ranura2 positionReftopileft "+positionRef2.current.left, positionRef2.current.top);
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
            y:positionRef3.current.top -ConstantsStatusBarHeight ,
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
            y:positionRef4.current.top -ConstantsStatusBarHeight ,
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
            y:positionRef.current.top -ConstantsStatusBarHeight ,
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
            y:positionRef2.current.top -ConstantsStatusBarHeight ,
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
            y:positionRef3.current.top -ConstantsStatusBarHeight ,
          });
        }
        posicioRespostesARanures[2] =3;
        console.log("Ⓜ️ ✅  .positionReftopileft "+positionRef3.current.left, positionRef3.current.top);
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
            y:positionRef4.current.top -ConstantsStatusBarHeight ,
          });
        }
          if(posicioRespostesARanures[3] ==3){
            posicioRespostesARanures[3] =0;
          }
        posicioRespostesARanures[3] =3;
        console.log("©️✅ Pan3 positionRef4 top/left "+positionRef4.current.left, positionRef4.current.top);
        console.log("©️✅ Pan3 RAnura4 cumpleix "+Ranura1.current.x, Ranura1.current.y);
        }
        else{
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
              y:positionRef.current.top -ConstantsStatusBarHeight ,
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
          console.log("🐯 ❌ box1ref.y "+box1Ref.current.y)
          console.log("🐯 ❌ distancia "+Math.pow(box1Ref.current.x -positionRef.current.left, 2) +"a a "+Math.pow(box1Ref.current.y - positionRef.current.top , 2))
        }

        //Ranura 2
        if(( Math.pow(box4Ref.current.x -positionRef2.current.left, 2) +Math.pow(box4Ref.current.y - positionRef2.current.top , 2))<distanciaARanura){ 
          if(NoHiHa2respostesARanura2(4)){
            setBox4({
            x:positionRef2.current.left,
            y:positionRef2.current.top -ConstantsStatusBarHeight ,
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
            y:positionRef3.current.top -ConstantsStatusBarHeight ,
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
            y:positionRef4.current.top -ConstantsStatusBarHeight ,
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
        console.log("©️ ❌Pan4 RAnura no cumpleix4 "+(box1Ref.current.x- positionRef4.current.left),box1Ref.current.x,positionRef4.current.top);
      }
        console.log("---------------------------------Fi Pan4------------------------- "); 
      
    }
    }),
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
        {/*Inici Respostes */ }
        <View style={styles.contenidorrespostes}>
          {/*Resposta 1 */}
          <View {...pan1.panHandlers} style={{zIndex:1000}}>
            <View style={[styles.box,styles.Ranura,{left:box1.x , top: box1.y ,backgroundColor: '#8afa9d',zIndex: 400,},]}>
                <Text style={styles.textBox}>
                  {informacioPregunta.resposta1}
                </Text>
            </View>
            <View style={[styles.box,styles.Ranura,
                {
                  left:box1.x,
                  top: box1.y +4,
                  backgroundColor: '#3CB44C',
                  zIndex: 300,
                },
              ]}
            >
                <Text style={styles.textBox}>
                  {informacioPregunta.resposta1}
                </Text>
            </View>
          </View>
          {/* Resposta 2 */}
          <View {...pan2.panHandlers} style={{zIndex:1000}}>
            <View style={[styles.box,styles.Ranura,{left:box2.x , top: box2.y ,backgroundColor: '#8afa9d',zIndex: 400,},]}>
                <Text style={styles.textBox}>
                  {informacioPregunta.resposta2}
                </Text>
            </View>
            <View style={[styles.box,styles.Ranura,
                {
                  left:box2.x,
                  top: box2.y +4,
                  backgroundColor: '#3CB44C',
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
            <View style={[styles.box,styles.Ranura,{left:box3.x , top: box3.y ,backgroundColor: '#8afa9d',zIndex: 400,},]}>
                <Text style={styles.textBox}>
                  {informacioPregunta.resposta3}              
                </Text>
            </View>
            <View style={[styles.box,styles.Ranura,
                {
                  left:box3.x,
                  top: box3.y +4,
                  backgroundColor: '#3CB44C',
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
            <View style={[styles.box,styles.Ranura,{left:box4.x , top: box4.y ,backgroundColor: '#8afa9d',zIndex: 400,},]}>
                <Text style={styles.textBox}>
                  {informacioPregunta.resposta4}
                </Text>
            </View>
            <View style={[styles.box,styles.Ranura,
                {
                  left:box4.x,
                  top: box4.y +4,
                  backgroundColor: '#3CB44C',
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
              <View ref={contenidorResposta2} style={[styles.slot,{left:DistanciaRespostesarray[1]}]} />
              <View ref={contenidorResposta3} style={[styles.slot,{left:DistanciaRespostesarray[2]}]} />
              <View ref={contenidorResposta4} style={[styles.slot,{left:DistanciaRespostesarray[3]}]}/>
            </View>
          
        </View>

         <TouchableOpacity style={{backgroundColor:'red', position:'absolute', left:0, top:0,}} onPress={() => ComprovarRespostaSequencia(informacioPregunta.comprovacio)}>
            <View style={[styles.butoCorregir,{left:SCREEN_W*0.05 , top:SCREEN_H*0.8,backgroundColor: '#8afa9d',zIndex: 400,},]}>
                <Text style={styles.textButoCorregir}>
                  Correct          
                </Text>
            </View>
            <View style={[styles.butoCorregir,
                {
                  left:SCREEN_W*0.05,
                  top: SCREEN_H*0.8 +4,
                  backgroundColor: '#3CB44C',
                  zIndex: 300,
                },
              ]}
            >
            
                <Text style={styles.textButoCorregir}>
                  Correct         
                </Text>
            
            </View>
          </TouchableOpacity>

    </View>
  );
}

// ------------------------------ Estilos clásicos ------------------------------
const styles = StyleSheet.create({
  container: {
    flex:1,
    backgroundColor: '#333645',
  },
    title: {
    fontSize: 28,
    letterSpacing:-1.1,
    fontFamily:'Rubik-Black',
    marginBottom: 10,
    top: 0,
    marginTop:SCREEN_H*0.05 + ConstantsStatusBarHeight,
    color:'white',
    textAlign: 'center',
  },
  positionabsolute: {
    position: 'absolute',
  
  },
  positionrelative: {
    position: 'relative',
     backgroundColor: 'red',
  },
  contenidorrespostes: {
    position: 'absolute',
  
    justifyContent:'center',
    width:SCREEN_W,
    marginTop: ConstantsStatusBarHeight,
  },
   slot: {
    width: SCREEN_W*0.21,                 // Ancho relativo al contenedor
    height: SCREEN_H*0.06,                   // Alto según CSS
    backgroundColor: '#1f2025',   // Color de fondo
    borderWidth: 2,    
    position: 'absolute', // Posición absoluta  
    marginHorizontal:3,         // Grosor de borde
    borderColor: '#444',          // Color de borde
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
    height:SCREEN_H*0.2,
    alignContent:'center',
    justifyContent:'center',
    top:SCREEN_H*0.4,
    flexDirection:'row',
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
    width:SCREEN_W*0.21,
    alignItems:'center',
    borderRadius: 5,
    padding: 10,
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
        color: 'white',
    width:SCREEN_W*0.3, 
      letterSpacing:-1.1,
    textAlign:'center',
    fontFamily: 'Rubik-Black',
  
    fontSize: 13,
    
  },
   textButoCorregir:{
        color: 'white',
    width:SCREEN_W*0.3, 
      letterSpacing:-1.1,
    textAlign:'center',
    fontFamily: 'Rubik-Black',
  
    fontSize: 20,
    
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

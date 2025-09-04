import React, { useRef, useState, useMemo, useEffect } from 'react';
import { View, StyleSheet, PanResponder, Dimensions, UIManager,
  findNodeHandle, Text, TouchableOpacity, SafeAreaView, Animated, TouchableWithoutFeedback } from 'react-native';
import Constants from 'expo-constants';
import Svg, { Line } from 'react-native-svg';
import { useFonts } from 'expo-font';
import { Ionicons, MaterialIcons, FontAwesome, Entypo } from '@expo/vector-icons';
// Helpers
const { width: SCREEN_W, height: SCREEN_H } = Dimensions.get('window');
const widthBoxElement = 80;
const heightBoxElement = 80;
const centerX = b => b.left + widthBoxElement / 2;
const centerY = b => b.top + heightBoxElement / 2;
  
  const AmpladaElement = SCREEN_W*0.2;
  const AlturaElement = SCREEN_H*0.1;
export default function TwoBoxesPanResponder({informacioPregunta,  haResposCorrectament, haResposIncorrectament }) {
        const [fontsLoaded] = useFonts({
          'Rubik-Bold': require('../../Lato,Rubik/Rubik/static/Rubik-Medium.ttf'),
          'Rubik-Black': require('../../Lato,Rubik/Rubik/static/Rubik-Italic.ttf'),
        });
  // Initial constants
  const distanciaARanura = 80;
  const [showPopupCorrect, setShowPopupCorrect] = useState(false);
  const translateY = useRef(new Animated.Value(SCREEN_H)).current;
  const popupOpacity = useRef(new Animated.Value(0)).current;

  const [showPopupWrong, setShowPopupWrong] = useState(false);
  const wrongtranslateY = useRef(new Animated.Value(SCREEN_H)).current;
  const wrongpopupOpacity = useRef(new Animated.Value(0)).current;

  const triggerPopup = () => {
    setShowPopupCorrect(true);
  };
  useEffect(() => {
    if (showPopupCorrect) {
      Animated.parallel([
        Animated.timing(translateY, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(popupOpacity, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(translateY, {
          toValue: SCREEN_H,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(popupOpacity, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();
    }

  }, [showPopupCorrect, translateY, popupOpacity]);

   useEffect(() => {
    if (showPopupWrong) {
      Animated.parallel([
        Animated.timing(wrongtranslateY, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(wrongpopupOpacity, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(wrongtranslateY, {
          toValue: SCREEN_H,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(wrongpopupOpacity, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();
    }

  }, [showPopupWrong, wrongtranslateY, wrongpopupOpacity]);

  const liniaOcupaUnaPosicio = useRef([0,0,0,0]);
  //Linia
  const contenidorResposta1E = useRef(null);
  const contenidorResposta2E = useRef(null);
  const contenidorResposta3E = useRef(null);
  const contenidorResposta4E = useRef(null);
   const AjusteCordenadasy = 0;
    const contenidorResposta1D = useRef(null);
  const contenidorResposta2D = useRef(null);
  const contenidorResposta3D = useRef(null);
  const contenidorResposta4D = useRef(null);

  const box1ERef = useRef({left:0,top:0});
  const box2ERef = useRef({left:0,top:0});
  const box3ERef = useRef({left:0,top:0});
  const box4ERef = useRef({left:0,top:0});

  const perUsarAFuncio = useRef(null);
  const positionRef1E = useRef({ left: 0, top: 0 });
  const positionRef2E = useRef({ left: 0, top: 0 });
  const positionRef3E = useRef({ left: 0, top: 0 });
  const positionRef4E = useRef({ left: 0, top: 0 });

  const positionRef1D = useRef({ left: 0, top: 0 });
  const positionRef2D = useRef({ left: 0, top: 0 });
  const positionRef3D = useRef({ left: 0, top: 0 });
  const positionRef4D = useRef({ left: 0, top: 0 });

  const [box1E, setBox1E] = useState({left:0, top:0});
  const [box2E, setBox2E] = useState({left:0, top:0});
  const [box3E, setBox3E] = useState({left:0, top:0});
  const [box4E, setBox4E] = useState({left:0, top:0});

   const [box1D, setBox1D] = useState({left:0,top:0});
   const [box2D, setBox2D] = useState({x:0,y:0});
   const [box3D, setBox3D] = useState({x:0,y:0});
   const [box4D, setBox4D] = useState({x:0,y:0});

  const box1EFinal = useRef({ left: 0, top: 0 });
  const box2EFinal = useRef({ left: 0, top: 0 });
  const box3EFinal = useRef({ left: 0, top: 0 });
  const box4EFinal = useRef({ left: 0, top: 0 });


  useEffect(() => {
   
   
    // se actualiza tras cada render
  }, [box2E]);
  useEffect(() => {
    box1ERef.current = box1E; 
    const x1 = centerX(box1E);
    const y1 = centerY(box1E);
    console.log("x1:", x1, "y1:", y1);
   // console.log("ha canviat box 1E",box1E)       // se actualiza tras cada render
  }, [box1E]);

   useEffect(() => {
   box2ERef.current = box2E; 
        // se actualiza tras cada render
  }, [box2E]);
  useEffect(() => {
   box3ERef.current = box3E; 
   console.log("ha canviat box 3E",box3ERef.current);       // se actualiza tras cada render
        // se actualiza tras cada render
  }, [box3E]);
  useEffect(() => {
    box4ERef.current = box4E; 
      // se actualiza tras cada render
  }, [box4E]);


  
  const INIT_B = useMemo(() => ({ top: 320 + Constants.statusBarHeight, left: 240, width: 80, height: 80 }), []);

   function ComprovarRespostaSequencia(Resposta) {
      const digitos = Resposta
      .toString()                  // "4712"
      .padStart(4, "0")            // asegura 4 caracteres (por si hay ceros a la izquierda)
      .split("")                   // ["4", "7", "1", "2"]
      .map(Number);    
    
      if(JSON.stringify(digitos) == JSON.stringify(liniaOcupaUnaPosicio.current)){
        console.log("👿👿👿👿👿👿👿");
        haResposCorrectament("1");
      }
      else{
        console.log("👿👿👿👿👿👿👿 Resposta incorrecta", digitos, JSON.stringify(liniaOcupaUnaPosicio.current));
        haResposIncorrectament("adfg")
      }
  }

  useEffect(() => {
    const handle = findNodeHandle(contenidorResposta1E.current);
    if (handle) {
        UIManager.measureInWindow(handle, (x, y, width, height) => {
          console.log('left (x):', x);
          console.log('top (y):', y);
          console.log('width:', width);
          console.log('height:', height);
          const statusbar =  y-AjusteCordenadasy;
          positionRef1E.current = { left: x, top: statusbar, width:width, height:height };
          setBox1E({ top: positionRef1E.current.top, left:positionRef1E.current.left });
          box1EFinal.current = { left: x, top: statusbar };
          console.log('👿👿positionRef1E:',positionRef1E.current);
          // Aquí puedes guardar x e y en una variable de estado o ref

        });
      }
    const handle2 = findNodeHandle(contenidorResposta2E.current);
    if (handle2) {
        UIManager.measureInWindow(handle2, (x, y, width, height) => {
          console.log('left (x):', x);
          console.log('top (y):', y);
          console.log('width:', width);
          console.log('height:', height);
          const statusbar =  y-AjusteCordenadasy;
          positionRef2E.current = { left: x, top: statusbar,  width:width, height:height };
          setBox2E({ top: positionRef2E.current.top, left:positionRef2E.current.left });
          box2EFinal.current = { left: x, top: statusbar };
          
          // Aquí puedes guardar x e y en una variable de estado o ref

        });
      }
    const handle3 = findNodeHandle(contenidorResposta3E.current);
    if (handle3) {
        UIManager.measureInWindow(handle3, (x, y, width, height) => {
          console.log('left (x):', x);
          console.log('top (y):', y);
          console.log('width:', width);
          console.log('height:', height);
          const statusbar =  y-AjusteCordenadasy;
          positionRef3E.current = { left: x, top: statusbar,  width:width, height:height };
          setBox3E({ top: positionRef3E.current.top, left:positionRef3E.current.left });
          box3EFinal.current = { left: x, top: statusbar };
          // Aquí puedes guardar x e y en una variable de estado o ref

        });
      }
    const handle4 = findNodeHandle(contenidorResposta4E.current);
    if (handle4) {
        UIManager.measureInWindow(handle4, (x, y, width, height) => {
          console.log('left (x):', x);
          console.log('top (y):', y);
          console.log('width:', width);
          console.log('height:', height);
          const statusbar =  y-AjusteCordenadasy;
          positionRef4E.current = { left: x, top: statusbar,  width:width, height:height };
          box4EFinal.current = { left: x, top: statusbar };
  
          setBox4E({ top: positionRef4E.current.top, left:positionRef4E.current.left });
         
          // Aquí puedes guardar x e y en una variable de estado o ref

        });
      }
      const handle5 = findNodeHandle(contenidorResposta1D.current);
    if (handle5) {
        UIManager.measureInWindow(handle5, (x, y, width, height) => {
          console.log('left (x):', x);
          console.log('top (y):', y);
          console.log('width:', width);
          console.log('height:', height);
          const statusbar = y-AjusteCordenadasy;
          positionRef1D.current = { left: x, top: statusbar };
          setBox1D({ top: positionRef1D.current.top, left:positionRef1D.current.left });
          console.log("❤️❤️❤️ positionRef1D:", positionRef1D.current);
          // Aquí puedes guardar x e y en una variable de estado o ref

        });
      }
       const handle6 = findNodeHandle(contenidorResposta2D.current);
    if (handle6) {
        UIManager.measureInWindow(handle6, (x, y, width, height) => {
          console.log('left (x):', x);
          console.log('top (y):', y);
          console.log('width:', width);
          console.log('height:', height);
          const statusbar =  y-AjusteCordenadasy;
          positionRef2D.current = { left: x, top: statusbar };
          setBox2D({ top: positionRef2D.current.top, left:positionRef2D.current.left });
         
          // Aquí puedes guardar x e y en una variable de estado o ref

        });
      }
    const handle7 = findNodeHandle(contenidorResposta3D.current);
    if (handle7) {
        UIManager.measureInWindow(handle7, (x, y, width, height) => {
          console.log('left (x):', x);
          console.log('top (y):', y);
          console.log('width:', width);
          console.log('height:', height);
          const statusbar =  y-AjusteCordenadasy;
          positionRef3D.current = { left: x, top: statusbar };
          setBox3D({ top: positionRef3D.current.top, left:positionRef3D.current.left });
         
          // Aquí puedes guardar x e y en una variable de estado o ref

        });
      }
       const handle8 = findNodeHandle(contenidorResposta4D.current);
    if (handle8) {
        UIManager.measureInWindow(handle8, (x, y, width, height) => {
          console.log('left (x):', x);
          console.log('top (y):', y);
          console.log('width:', width);
          console.log('height:', height);
          const statusbar =  y-AjusteCordenadasy;
          positionRef4D.current = { left: x, top: statusbar };
          setBox4D({ top: positionRef4D.current.top, left:positionRef4D.current.left });
         
          // Aquí puedes guardar x e y en una variable de estado o ref

        });
      }
      
  }, []);
  const dist = (a, b) => {
    const dx = a.left - b.left;
    const dy = a.top  - b.top;
    return Math.sqrt(dx * dx + dy * dy); // o Math.hypot(dx, dy)
};



  const INIT_A3 = useMemo(() => ({ top: 60 + Constants.statusBarHeight, left: 40, width: 80, height: 80 }), []);
  
  const INIT_A4 = useMemo(() => ({ top: 60 + Constants.statusBarHeight, left: 40, width: 80, height: 80 }), []);
  const [boxA, setBoxA] = useState(positionRef1E.current);
  const [boxB, setBoxB] = useState(INIT_B);
  const lastPos3 = useRef(null);
  // Keep the last positions to calculate deltas


      const pan1E = useRef(
        PanResponder.create({
          onMoveShouldSetPanResponder: () => true,
          onStartShouldSetPanResponder: () => true,
          onPanResponderGrant: () => {
          
          },
          onPanResponderMove: (_, gesture) => {
            // Sumamos el desplazamiento al centro guardado
      
              setBox1E({
              left: box1EFinal.current.left +gesture.dx,
              top: box1EFinal.current.top  +gesture.dy - Constants.statusBarHeight,
            });
            console.log("box1E en moviment", box1ERef.current);
          },
          onPanResponderRelease: (_, gesture) => {
            console.log("deixat", box2ERef.current.left, box2ERef.current.top);
            const minimoEntre4numeros = Math.min(dist(box1ERef.current, positionRef1D.current),dist(box1ERef.current, positionRef2D.current),dist(box1ERef.current, positionRef3D.current),dist(box1ERef.current, positionRef4D.current));
            box1EFinal.current = { left: box1ERef.current.left, top: box1ERef.current.top };
            if (liniaOcupaUnaPosicio.current[0] == 0 && minimoEntre4numeros == dist(box1ERef.current, positionRef1D.current) &&dist(box1ERef.current, positionRef1D.current) < distanciaARanura) {
                setBox1E({
                    left: positionRef1D.current.left,
                    top: positionRef1D.current.top,
                });
                liniaOcupaUnaPosicio.current.indexOf(1) != -1 ? (liniaOcupaUnaPosicio.current[ liniaOcupaUnaPosicio.current.indexOf(1) ] = 0) : null;
                liniaOcupaUnaPosicio.current[0] = 1;
                console.log("Pan3 🐯Aixo es dist" + dist(box1ERef.current, positionRef1D.current));
                console.log("🤣 Array", liniaOcupaUnaPosicio.current);
            }
            else if (liniaOcupaUnaPosicio.current[1] == 0 && minimoEntre4numeros == dist(box1ERef.current, positionRef2D.current) &&dist(box1ERef.current, positionRef2D.current) < distanciaARanura) {
                setBox1E({
                    left: positionRef2D.current.left,
                    top: positionRef2D.current.top,
                });
                liniaOcupaUnaPosicio.current.indexOf(1) != -1 ? (liniaOcupaUnaPosicio.current[ liniaOcupaUnaPosicio.current.indexOf(1) ] = 0) : null;
                liniaOcupaUnaPosicio.current[1] = 1;
                console.log("Pan3 🙅‍♂️ Aixo es dist" + dist(box1ERef.current, positionRef2D.current));
                console.log("🤣 Array", liniaOcupaUnaPosicio.current);
            }
            else if (liniaOcupaUnaPosicio.current[2] == 0 && minimoEntre4numeros == dist(box1ERef.current, positionRef3D.current) && dist(box1ERef.current, positionRef3D.current) < distanciaARanura) {
                setBox1E({
                    left: positionRef3D.current.left,
                    top: positionRef3D.current.top,
                });
                liniaOcupaUnaPosicio.current.indexOf(1) != -1
                    ? (liniaOcupaUnaPosicio.current[ liniaOcupaUnaPosicio.current.indexOf(1) ] = 0)
                    : null;
                liniaOcupaUnaPosicio.current[2] = 1;
                console.log("Pan3 Ⓜ️ Aixo es dist" + dist(box4ERef.current, positionRef3D.current));
                console.log("🤣 Array", liniaOcupaUnaPosicio);
            }
            else if (liniaOcupaUnaPosicio.current[3] == 0 &&minimoEntre4numeros == dist(box1ERef.current, positionRef4D.current) &&dist(box1ERef.current, positionRef4D.current) < distanciaARanura) {
                setBox1E({
                    left: positionRef4D.current.left,
                    top: positionRef4D.current.top,
                });
                liniaOcupaUnaPosicio.current.indexOf(1) != -1 ? (liniaOcupaUnaPosicio.current[ liniaOcupaUnaPosicio.current.indexOf(1) ] = 0) : null; 
                liniaOcupaUnaPosicio.current[3] = 1;
                console.log("Pan3 ©️ Aixo es dist" + dist(box1ERef.current, positionRef4D.current));
                console.log("🤣 Array", liniaOcupaUnaPosicio);
            }
            else {
                setBox1E({
                    left: positionRef1E.current.left,
                    top: positionRef1E.current.top,
                });
                box1EFinal.current = {
                    left: positionRef1E.current.left,
                    top: positionRef1E.current.top,
                };
                liniaOcupaUnaPosicio.current.indexOf(1) != -1 ? (liniaOcupaUnaPosicio.current[ liniaOcupaUnaPosicio.current.indexOf(1) ] = 0) : null;
                console.log("🤣 Array", liniaOcupaUnaPosicio);
                console.log("Pan3 ❌ Aixo es dist" + dist(box1ERef.current, positionRef1D.current));
            }

            console.log("---------------------------------Fi Pan2------------------------- ");
},
        })
      ).current;
      const pan2E = useRef(
        PanResponder.create({
          onMoveShouldSetPanResponder: () => true,
          onStartShouldSetPanResponder: () => true,
          onPanResponderGrant: () => {
              
          },
          onPanResponderMove: (_, gesture) => {
            // Sumamos el desplazamiento al centro guardado
            setBox2E({
              left: box2EFinal.current.left +gesture.dx,
              top: box2EFinal.current.top  +gesture.dy - Constants.statusBarHeight,
            });
            console.log("box2E en moviment", box2ERef.current);
          },
          onPanResponderRelease: (_, gesture) => {
            console.log("deixat", box2ERef.current.left, box2ERef.current.top);
            const minimoEntre4numeros = Math.min( dist(box2ERef.current, positionRef1D.current), dist(box2ERef.current, positionRef2D.current), dist(box2ERef.current, positionRef3D.current), dist(box2ERef.current, positionRef4D.current));
            box2EFinal.current = {left:box2ERef.current.left, top:box2ERef.current.top};
            if (liniaOcupaUnaPosicio.current[0] == 0 && minimoEntre4numeros == dist(box2ERef.current, positionRef1D.current) &&dist(box2ERef.current, positionRef1D.current) < distanciaARanura) {
            setBox2E({
                left: positionRef1D.current.left,
                top:  positionRef1D.current.top,
            });

            liniaOcupaUnaPosicio.current.indexOf(2) != -1 ? (liniaOcupaUnaPosicio.current[ liniaOcupaUnaPosicio.current.indexOf(2) ] = 0): null;
            liniaOcupaUnaPosicio.current[0] = 2;
            console.log("Pan3 🐯Aixo es dist" + dist(box4ERef.current, positionRef1D.current));
            console.log("🤣 Array", liniaOcupaUnaPosicio.current);
            }
            else if (liniaOcupaUnaPosicio.current[1] == 0 &&minimoEntre4numeros == dist(box2ERef.current, positionRef2D.current) &&dist(box2ERef.current, positionRef2D.current) < distanciaARanura) {
                setBox2E({
                    left: positionRef2D.current.left,
                    top:  positionRef2D.current.top,
                });
                liniaOcupaUnaPosicio.current.indexOf(2) != -1? (liniaOcupaUnaPosicio.current[ liniaOcupaUnaPosicio.current.indexOf(2) ] = 0): null;
                liniaOcupaUnaPosicio.current[1] = 2;

                console.log("Pan3 🙅‍♂️ Aixo es dist" + dist(box3ERef.current, positionRef2D.current));
                console.log("🤣 Array", liniaOcupaUnaPosicio.current);
            }
            else if (liniaOcupaUnaPosicio.current[2] == 0 &&minimoEntre4numeros == dist(box2ERef.current, positionRef3D.current) &&dist(box2ERef.current, positionRef3D.current) < distanciaARanura) {
                setBox2E({
                    left: positionRef3D.current.left,
                    top:  positionRef3D.current.top,
                });
                liniaOcupaUnaPosicio.current.indexOf(2) != -1? (liniaOcupaUnaPosicio.current[ liniaOcupaUnaPosicio.current.indexOf(2) ] = 0): null;
                liniaOcupaUnaPosicio.current[2] = 2;
                console.log("Pan3 Ⓜ️ Aixo es dist" + dist(box4ERef.current, positionRef3D.current));
                console.log("🤣 Array", liniaOcupaUnaPosicio.current);
            }
            else if (liniaOcupaUnaPosicio.current[3] == 0 && minimoEntre4numeros == dist(box2ERef.current, positionRef4D.current) &&dist(box2ERef.current, positionRef4D.current) < distanciaARanura) {
                setBox2E({
                    left: positionRef4D.current.left,
                    top:  positionRef4D.current.top,
                });
                liniaOcupaUnaPosicio.current.indexOf(2) != -1 ? (liniaOcupaUnaPosicio.current[ liniaOcupaUnaPosicio.current.indexOf(2) ] = 0) : null;
                liniaOcupaUnaPosicio.current[3] = 2;
                console.log("Pan3 ©️ Aixo es dist" + dist(box4ERef.current, positionRef4D.current));
                console.log("🤣 Array", liniaOcupaUnaPosicio.current);
            }
            else {
            setBox2E({
                left: positionRef2E.current.left,
                top:  positionRef2E.current.top,
            });
            box2EFinal.current = {left: positionRef2E.current.left,top:  positionRef2E.current.top,};
            
            liniaOcupaUnaPosicio.current.indexOf(2) != -1? (liniaOcupaUnaPosicio.current[ liniaOcupaUnaPosicio.current.indexOf(2) ] = 0): null;
            console.log("🤣 Array", liniaOcupaUnaPosicio.current);
            console.log("Pan3 ❌ Aixo es dist" + dist(box4ERef.current, positionRef1D.current));
            }
            console.log("---------------------------------Fi Pan2------------------------- "); 
        },
        })
      ).current;
      const pan3E = useRef(
        PanResponder.create({
          onMoveShouldSetPanResponder: () => true,
          onStartShouldSetPanResponder: () => true,
          onPanResponderGrant: () => {
               
          },
          onPanResponderMove: (_, gesture) => {
            // Sumamos el desplazamiento al centro guardado
            setBox3E({
              left: box3EFinal.current.left + gesture.dx,
              top: box3EFinal.current.top + gesture.dy - Constants.statusBarHeight,
            });
          //  console.log("box3E en moviment", positionRef3E.current);
    
          },
          onPanResponderRelease: (_, gesture) => {
            console.log("deixat", positionRef3E.current.left, positionRef3E.current.top);
             box3EFinal.current = {left:box3ERef.current.left, top:box3ERef.current.top};
            const minimoEntre4numeros = Math.min( dist(box3ERef.current, positionRef1D.current), dist(box3ERef.current, positionRef2D.current), dist(box3ERef.current, positionRef3D.current), dist(box3ERef.current, positionRef4D.current));
            if ( liniaOcupaUnaPosicio.current[0] == 0 && minimoEntre4numeros== dist(box3ERef.current, positionRef1D.current) && dist(box3ERef.current, positionRef1D.current) < distanciaARanura) {
              setBox3E({
                    left:positionRef1D.current.left,
                    top:positionRef1D.current.top,
                });
              
                liniaOcupaUnaPosici.current.indexOf(3) != -1 ? liniaOcupaUnaPosicio.current[ liniaOcupaUnaPosicio.current.indexOf(3)]=0 : null;
                liniaOcupaUnaPosicio.current[0]=3;
                console.log("Pan3 🐯Aixo es dist"+dist(box4ERef.current, positionRef1D.current));
                console.log("🤣 Array",liniaOcupaUnaPosicio.current);
            }
            else if (liniaOcupaUnaPosicio.current[1] == 0 && minimoEntre4numeros== dist(box3ERef.current, positionRef2D.current) && dist(box3ERef.current, positionRef2D.current) < distanciaARanura) {
              setBox3E({
                    left:positionRef2D.current.left,
                    top:positionRef2D.current.top,
                });
                
                liniaOcupaUnaPosicio.current.indexOf(3) != -1 ? liniaOcupaUnaPosicio.current[ liniaOcupaUnaPosicio.current.indexOf(3)]=0 : null;
                liniaOcupaUnaPosicio.current[1]=3;
                console.log("Pan3 🙅‍♂️ Aixo es dist"+dist(box3ERef.current, positionRef2D.current));
                console.log("🤣 Array",liniaOcupaUnaPosicio.current);
            }
            else if (liniaOcupaUnaPosicio.current[2] == 0 &&minimoEntre4numeros== dist(box3ERef.current, positionRef3D.current) && dist(box3ERef.current, positionRef3D.current) < distanciaARanura) {
              setBox3E({
                    left:positionRef3D.current.left,
                    top:positionRef3D.current.top,
                });
                
                liniaOcupaUnaPosicio.current.indexOf(3) != -1 ? liniaOcupaUnaPosicio.current[ liniaOcupaUnaPosicio.current.indexOf(3)]=0 : null;
                liniaOcupaUnaPosicio.current[2]=3;
                console.log("Pan3 Ⓜ️ Aixo es dist"+dist(box4ERef.current, positionRef3D.current));
                console.log("🤣 Array",liniaOcupaUnaPosicio);
            }
            else if (liniaOcupaUnaPosicio.current[3] == 0 && minimoEntre4numeros== dist(box3ERef.current, positionRef4D.current) && dist(box3ERef.current, positionRef4D.current) < distanciaARanura) {
                    setBox3E({
                        left:positionRef4D.current.left,
                        top:positionRef4D.current.top,
                    });
                 
                liniaOcupaUnaPosicio.current.indexOf(3) != -1 ? liniaOcupaUnaPosicio.current[ liniaOcupaUnaPosicio.current.indexOf(3)]=0 : null;
                liniaOcupaUnaPosicio.current[3]=3;
                console.log("Pan3 ©️ Aixo es dist"+dist(box4ERef.current, positionRef4D.current));
                console.log("🤣 Array",liniaOcupaUnaPosicio);
            }
            else {
                
                setBox3E({
                    left:positionRef3E.current.left,
                    top:positionRef3E.current.top,
                });
                 box3EFinal.current = {left:positionRef3E.current.left, top:positionRef3E.current.top};
                liniaOcupaUnaPosicio.current.indexOf(3) != -1 ? liniaOcupaUnaPosicio.current[ liniaOcupaUnaPosicio.current.indexOf(3)]=0 : null;
                
                console.log("🤣 Array",liniaOcupaUnaPosicio.current);
                console.log("Pan3 ❌ Aixo es dist"+dist(box4ERef.current, positionRef1D.current));
                
         
            }
            console.log("---------------------------------Fi Pan2------------------------- "); 
        },
        })
      ).current;
         const pan4E = useRef(
        PanResponder.create({
          onMoveShouldSetPanResponder: () => true,
          onStartShouldSetPanResponder: () => true,
          onPanResponderGrant: () => {
                
          },
          onPanResponderMove: (_, gesture) => {
            // Sumamos el desplazamiento al centro guardado
            setBox4E({
              left: box4EFinal.current.left +gesture.dx,
              top: box4EFinal.current.top +gesture.dy - Constants.statusBarHeight,
            });
            console.log("box3E en moviment", positionRef4E.current);
    
          },
          onPanResponderRelease: (_, gesture) => {
            console.log("deixat", positionRef4E.current.left, positionRef4E.current.top);
            box4EFinal.current = {left:box4ERef.current.left, top:box4ERef.current.top};
            const minimoEntre4numeros = Math.min( dist(box4ERef.current, positionRef1D.current), dist(box4ERef.current, positionRef2D.current), dist(box4ERef.current, positionRef3D.current), dist(box4ERef.current, positionRef4D.current));
            if ( liniaOcupaUnaPosicio.current[0] == 0 && minimoEntre4numeros== dist(box4ERef.current, positionRef1D.current) && dist(box4ERef.current, positionRef1D.current) < distanciaARanura) {
              setBox4E({
                    left:positionRef1D.current.left,
                    top:positionRef1D.current.top,
                });
                liniaOcupaUnaPosicio.current.indexOf(3) != -1 ? liniaOcupaUnaPosicio.current[ liniaOcupaUnaPosicio.current.indexOf(4)]=0 : null;
                liniaOcupaUnaPosicio.current[0]=4;
                console.log("Pan4 🐯Aixo es dist"+dist(box4ERef.current, positionRef1D.current));
                console.log("🤣 Array",liniaOcupaUnaPosicio.current);
            }
            else if ( liniaOcupaUnaPosicio.current[1] == 0 && minimoEntre4numeros== dist(box4ERef.current, positionRef2D.current) && dist(box4ERef.current, positionRef2D.current) < distanciaARanura) {
              setBox4E({
                    left:positionRef2D.current.left,
                    top:positionRef2D.current.top,
                });
                liniaOcupaUnaPosicio.current.indexOf(4) != -1 ? liniaOcupaUnaPosicio.current[ liniaOcupaUnaPosicio.current.indexOf(4)]=0 : null;
                liniaOcupaUnaPosicio.current[1]=4;
                console.log("Pan4 🙅‍♂️ Aixo es dist"+dist(box4ERef.current, positionRef2D.current));
                console.log("🤣 Array",liniaOcupaUnaPosicio);
            }
            else if (liniaOcupaUnaPosicio.current[2] == 0 && minimoEntre4numeros== dist(box4ERef.current, positionRef3D.current) && dist(box4ERef.current, positionRef3D.current) < distanciaARanura) {
                setBox4E({
                    left:positionRef3D.current.left,
                    top:positionRef3D.current.top,
                });
                liniaOcupaUnaPosicio.current.indexOf(4) != -1 ? liniaOcupaUnaPosicio.current[ liniaOcupaUnaPosicio.current.indexOf(4)]=0 : null;
                liniaOcupaUnaPosicio.current[2]=4;
                console.log("Pan 4 Ⓜ️ Aixo es dist"+dist(box4ERef.current, positionRef3D.current));
                console.log("🤣 Array",liniaOcupaUnaPosicio);
            }
            else if (liniaOcupaUnaPosicio.current[3] == 0 && minimoEntre4numeros== dist(box4ERef.current, positionRef4D.current) && dist(box4ERef.current, positionRef4D.current) < distanciaARanura) {
                setBox4E({
                    left:positionRef4D.current.left,
                    top:positionRef4D.current.top,
                });
                liniaOcupaUnaPosicio.current.indexOf(4) != -1 ? liniaOcupaUnaPosicio.current[ liniaOcupaUnaPosicio.current.indexOf(4)]=0 : null;
                liniaOcupaUnaPosicio.current[3]=4;
                console.log("🤣 Array",liniaOcupaUnaPosicio);
                console.log("Pan4 ©️ Aixo es dist"+dist(box4ERef.current, positionRef4D.current));
            }
            else {
                 setBox4E({
                    left:positionRef4E.current.left,
                    top:positionRef4E.current.top,
                });
                liniaOcupaUnaPosicio.current.indexOf(4) != -1 ? liniaOcupaUnaPosicio.current[ liniaOcupaUnaPosicio.current.indexOf(4)]=0 : null;
                box4EFinal.current = {left:positionRef4E.current.left, top:positionRef4E.current.top};
             
                console.log("🤣 Array",liniaOcupaUnaPosicio.current);
                console.log("Pan4 ❌ Aixo es dist"+dist(box4ERef.current, positionRef4D.current));
         
            }
            console.log("---------------------------------Fi Pan2------------------------- "); 
        },
        })
      ).current;


  // Line endpoints depend on centers of the boxes
  const x1 = centerX(box1E);
  const y1 = centerY(box1E);
  const x2 = centerX(box2E);
  const y2 = centerY(box2E);
  const x3 = centerX(box3E);
  const y3 = centerY(box3E);
  const x4 = centerX(box4E);
  const y4 = centerY(box4E);

  return (
    <View style={styles.container}>
      {/* SVG line that follows the boxes */}
       <Text style={styles.title}>
               Match each attacker’s goal (left column) with what it means in practice (right column).
              </Text>
      <Svg style={StyleSheet.absoluteFill} pointerEvents="none">
        <Line x1={x1} y1={y1} x2={positionRef1E.current.left + heightBoxElement/2} y2={positionRef1E.current.top + widthBoxElement/2} stroke="white" strokeWidth={2} />
      </Svg>
      <Svg style={StyleSheet.absoluteFill} pointerEvents="none">
        <Line x1={x2} y1={y2} x2={positionRef2E.current.left + heightBoxElement/2} y2={positionRef2E.current.top + widthBoxElement/2} stroke="white" strokeWidth={2} />
      </Svg>
      <Svg style={StyleSheet.absoluteFill} pointerEvents="none">
        <Line x1={x3} y1={y3} x2={positionRef3E.current.left + heightBoxElement/2} y2={positionRef3E.current.top + widthBoxElement/2} stroke="white" strokeWidth={2} />
      </Svg>
       <Svg style={StyleSheet.absoluteFill} pointerEvents="none">
        <Line x1={x4} y1={y4} x2={positionRef4E.current.left + heightBoxElement/2} y2={positionRef4E.current.top + widthBoxElement/2} stroke="white" strokeWidth={2} />
      </Svg>

      {/* Boxes */}
      {/*Caja1*/}
      <View
        style={[styles.extremlinea, {top:box1E.top,left:box1E.left,zIndex: 1000,}]}
        {...pan1E.panHandlers}
      >
        <Text>hola</Text>
      </View>
          <View
        style={[styles.extremlinea,{top:box2E.top,left:box2E.left,zIndex: 1000,}]}
         {...pan2E.panHandlers}
      >
        <Text>hola</Text>
      </View>
      <View
        style={[styles.extremlinea,{top:box3E.top,left:box3E.left,zIndex: 1000,}]}
         {...pan3E.panHandlers}
      >
        <Text>hola</Text>
      </View>
        <View
        style={[styles.extremlinea,{top:box4E.top,left:box4E.left,zIndex: 1000,}]}
         {...pan4E.panHandlers}
      >
        <Text>hola</Text>
      </View>

   
      {/**Punts de referència */}
      <View style={[{justifyContent: 'center', flexDirection:'column',height:'100%',position:'absolute',top:0,left:SCREEN_W*0.1}]}>
            <View
                ref={contenidorResposta1E}
                style={[ styles.boxFixa, { zIndex:30}]}
            ><Text style={styles.textos}>Get our data and contacts</Text></View>
            <View
                style={[ styles.boxSombraEsquerra, { width:positionRef1E.current.width, height:positionRef1E.current.height, top:positionRef1E.current.top +4, left:positionRef1E.current.left-positionRef1E.current.width/2}]}
            ></View>
            <View
                ref={contenidorResposta2E}
                style={[styles.boxFixa, { zIndex:30}]}
            ><Text style={styles.textos}>Pretend to be us</Text></View>
            <View
                style={[ styles.boxSombraEsquerra, { width:positionRef2E.current.width, height:positionRef2E.current.height, top:positionRef2E.current.top +4, left:positionRef2E.current.left-positionRef2E.current.width/2}]}
            ><Text style={styles.textos}>Block or control our account</Text></View>
            <View
                ref={contenidorResposta3E}
                style={[styles.boxFixa, { zIndex:30}]}
            ><Text style={styles.textos}>Block or control our account</Text></View>
              <View
               
                style={[ styles.boxSombraEsquerra, { width:positionRef3E.current.width, height:positionRef3E.current.height, top:positionRef3E.current.top +4, left:positionRef3E.current.left-positionRef3E.current.width/2}]}
            ><Text style={styles.textos}>Pretend to be us</Text></View>
            <View
                ref={contenidorResposta4E}
                style={[styles.box, styles.boxFixa, { zIndex:30}]}
            >
              <Text style={styles.textos}>Steal money or shop without permission</Text></View>
              <View
               
                style={[ styles.boxSombraEsquerra, { width:positionRef4E.current.width, height:positionRef4E.current.height, top:positionRef4E.current.top +4, left:positionRef4E.current.left-positionRef4E.current.width/2}]}
            />
      </View>
      {/**Fi punts de referència columna esquerra */}
      {/**Inici punts de referència columna dreta */}
      <View style={[{justifyContent: 'center', flexDirection:'column',height:'100%',position:'absolute',top:0,left:SCREEN_W*0.7}]}>
        <View
            ref={contenidorResposta1D}
            style={[ styles.boxB,styles.boxFixaDreta,  { zIndex:100,width:AmpladaElement, height: AlturaElement }]}
    
      ><Text style={styles.textos}>Use our account to trick others.</Text></View>
         <View
                style={[ styles.boxSombraDreta, { width:AmpladaElement, height:AlturaElement, top:positionRef1D.current.top+4, left:0}]}
            />
            <View
            ref={contenidorResposta2D}
            style={[styles.boxB, styles.boxFixaDreta,{  width: AmpladaElement, height: AlturaElement }]}
    
        ><Text style={styles.textos}>Change the password to lock us out.</Text></View>
          <View
                style={[ styles.boxSombraDreta, { width:AmpladaElement, height:AlturaElement, top:positionRef2D.current.top +4, left:0}]}
            />
            <View
                ref={contenidorResposta3D}
            style={[ styles.boxB, styles.boxFixaDreta,{ width: AmpladaElement, height: AlturaElement }]}
        ><Text style={styles.textos}>Acceder a información privada.</Text></View>
                  <View
                style={[ styles.boxSombraDreta, { width:AmpladaElement, height:AlturaElement, top:positionRef3D.current.top +4, left:0}]}
            ></View>
                <View
                ref={contenidorResposta4D}
            style={[ styles.boxB, styles.boxFixaDreta,{ width: AmpladaElement, height: AlturaElement }]}
        ><Text style={styles.textos}>Spend or transfer our money.</Text></View>
                <View
                style={[ styles.boxSombraDreta, { width:AmpladaElement, height:AlturaElement, top:positionRef4D.current.top +4, left:0}]}
            />
       </View>
      
        <TouchableOpacity style={[styles.butoCorregir,{left:SCREEN_W*0.05 , bottom:SCREEN_H*0.05 + 2*Constants.statusBarHeight,backgroundColor: '#8afa9d',zIndex: 400,},]} onPress={()=> ComprovarRespostaSequencia(informacioPregunta.comprovacio)}>
              <Text style={styles.textButoCorregir}>
                Check          
              </Text>
        </TouchableOpacity>
        <View style={[styles.butoCorregir,{left:SCREEN_W*0.05, bottom: SCREEN_H*0.05 + 2*Constants.statusBarHeight -4,backgroundColor: '#3CB44C',zIndex: 300}]}>
              <Text style={styles.textButoCorregir}>
                Check         
              </Text>
          </View>
        

    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    backgroundColor: '#001022',
    height:SCREEN_H,

  },
  textos:{
    fontFamily:'Rubik-Bold',
    textAlign:'center',
        letterSpacing:-1.1,
    fontSize:12,
    width:'95%',
    color: '#555555',
    marginTop:'10%',

    left:'2.5%',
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
  popupButton: {
    backgroundColor: '#10b981',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 6,
    marginBottom: 16,
  },
  popupButtonText: {
    color: '#ffffff',
    fontWeight: '600',
    fontSize: 16,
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
    backgroundColor: '#8eff96',
    borderTopLeftRadius: 24,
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
    backgroundColor: '#fa434b',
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
    backgroundColor: '#3CB44C',
    borderRadius: 24,
    padding: 12,
  },
   WrongpopupIconBg: {
    backgroundColor: '#e5353f',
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
  extremlinea: {
    opacity: 0.001,
     borderRadius: 8 ,
     width:80,
     position:'absolute',
     height:80,
     zIndex:100,
     backgroundColor:'pink',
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
    title: {
    fontSize: 28,
    letterSpacing:-1.1,
    fontFamily:'Rubik-BlackBo',
    marginBottom: 10,
    top: 0,
    width: SCREEN_W*0.95,
    marginTop:SCREEN_H*0.01 + Constants.statusBarHeight,
    color:'white',

    left: SCREEN_W*0.025,
    textAlign: 'center',
  },
     textButoCorregir:{
        color: '#267731',
    width:SCREEN_W*0.3, 
      letterSpacing:-1.1,
    textAlign:'center',
    fontFamily: 'Rubik-Black',
  
    fontSize: 20,
    
  },
  boxFixa:{
    width: AmpladaElement ,
    height: AlturaElement,
    marginTop:20,
    backgroundColor: 'red',
    borderRadius: 8 ,
    position:'relative',
    backgroundColor: '#ffffff'
  },
    boxFixaDreta:{
    width: AmpladaElement,
    height: AlturaElement,
    marginTop:20,

    borderRadius: 8 ,
    position:'relative',
    zIndex:100,
    opacity:1,
    backgroundColor: '#ffffff'
  },
  boxSombraEsquerra:{
    position: 'absolute',
    backgroundColor: '#b4b4b4',
    borderRadius: 8 ,
  },
    boxSombraDreta:{
    position: 'absolute',
    backgroundColor: '#b4b4b4',
    borderRadius: 8 ,
    zIndex:1,
  },
  boxA: { position: 'relative',backgroundColor: '#4CAF50',top: 60 + Constants.statusBarHeight },
  boxB: { 
   
    width: AmpladaElement,
    height: AlturaElement,
   
    borderRadius: 8 ,
    position:'relative',


   },
});

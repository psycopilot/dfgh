import React, { useRef, useState, useMemo, useEffect } from 'react';
import { View, StyleSheet, PanResponder, Dimensions, UIManager,
  findNodeHandle, Text } from 'react-native';
import Constants from 'expo-constants';
import Svg, { Line } from 'react-native-svg';
import { useFonts } from 'expo-font';
// Helpers
const { width: SCREEN_W, height: SCREEN_H } = Dimensions.get('window');
const widthBoxElement = 80;
const heightBoxElement = 80;
const centerX = b => b.left + widthBoxElement / 2;
const centerY = b => b.top + heightBoxElement / 2;

export default function TwoBoxesPanResponder() {
        const [fontsLoaded] = useFonts({
          'Rubik-Bold': require('../../Lato,Rubik/Rubik/static/Rubik-Medium.ttf'),
          'Rubik-Black': require('../../Lato,Rubik/Rubik/static/Rubik-Italic.ttf'),
        });
  // Initial constants
  const distanciaARanura = 80;

  const liniaOcupaUnaPosicio = [0,0,0,0];
  //Linia
  const contenidorResposta1E = useRef(null);
  const contenidorResposta2E = useRef(null);
  const contenidorResposta3E = useRef(null);
  const contenidorResposta4E = useRef(null);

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

  
  useEffect(() => {
    const handle = findNodeHandle(contenidorResposta1E.current);
    if (handle) {
        UIManager.measureInWindow(handle, (x, y, width, height) => {
          console.log('left (x):', x);
          console.log('top (y):', y);
          console.log('width:', width);
          console.log('height:', height);
          const statusbar = Constants.statusBarHeight + y;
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
          const statusbar = Constants.statusBarHeight + y;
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
          const statusbar = Constants.statusBarHeight + y;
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
          const statusbar = Constants.statusBarHeight + y;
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
          const statusbar = Constants.statusBarHeight + y;
          positionRef1D.current = { left: x, top: statusbar };
          setBox1D({ top: positionRef1D.current.top, left:positionRef1D.current.left });
         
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
          const statusbar = Constants.statusBarHeight + y;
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
          const statusbar = Constants.statusBarHeight + y;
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
          const statusbar = Constants.statusBarHeight + y;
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


  const INIT_A2 = useMemo(() => ({ top: 180 + Constants.statusBarHeight, left: 40, width: 80, height: 80 }), []);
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
            if (liniaOcupaUnaPosicio[0] == 0 && minimoEntre4numeros == dist(box1ERef.current, positionRef1D.current) &&dist(box1ERef.current, positionRef1D.current) < distanciaARanura) {
                setBox1E({
                    left: positionRef1D.current.left,
                    top: positionRef1D.current.top,
                });
                liniaOcupaUnaPosicio.indexOf(1) != -1 ? (liniaOcupaUnaPosicio[ liniaOcupaUnaPosicio.indexOf(1) ] = 0) : null;
                liniaOcupaUnaPosicio[0] = 1;
                console.log("Pan3 🐯Aixo es dist" + dist(box4ERef.current, positionRef1D.current));
                console.log("🤣 Array", liniaOcupaUnaPosicio);
            }
            else if (liniaOcupaUnaPosicio[1] == 0 && minimoEntre4numeros == dist(box1ERef.current, positionRef2D.current) &&dist(box1ERef.current, positionRef2D.current) < distanciaARanura) {
                setBox1E({
                    left: positionRef2D.current.left,
                    top: positionRef2D.current.top,
                });
                liniaOcupaUnaPosicio.indexOf(1) != -1 ? (liniaOcupaUnaPosicio[ liniaOcupaUnaPosicio.indexOf(1) ] = 0) : null;
                liniaOcupaUnaPosicio[1] = 1;
                console.log("Pan3 🙅‍♂️ Aixo es dist" + dist(box3ERef.current, positionRef2D.current));
                console.log("🤣 Array", liniaOcupaUnaPosicio);
            }
            else if (liniaOcupaUnaPosicio[2] == 0 && minimoEntre4numeros == dist(box1ERef.current, positionRef3D.current) && dist(box1ERef.current, positionRef3D.current) < distanciaARanura) {
                setBox1E({
                    left: positionRef3D.current.left,
                    top: positionRef3D.current.top,
                });
                liniaOcupaUnaPosicio.indexOf(1) != -1
                    ? (liniaOcupaUnaPosicio[ liniaOcupaUnaPosicio.indexOf(1) ] = 0)
                    : null;
                liniaOcupaUnaPosicio[2] = 1;
                console.log("Pan3 Ⓜ️ Aixo es dist" + dist(box4ERef.current, positionRef3D.current));
                console.log("🤣 Array", liniaOcupaUnaPosicio);
            }
            else if (liniaOcupaUnaPosicio[3] == 0 &&minimoEntre4numeros == dist(box1ERef.current, positionRef4D.current) &&dist(box1ERef.current, positionRef4D.current) < distanciaARanura) {
                setBox1E({
                    left: positionRef4D.current.left,
                    top: positionRef4D.current.top,
                });
                liniaOcupaUnaPosicio.indexOf(1) != -1 ? (liniaOcupaUnaPosicio[ liniaOcupaUnaPosicio.indexOf(1) ] = 0) : null; 
                liniaOcupaUnaPosicio[3] = 1;
                console.log("Pan3 ©️ Aixo es dist" + dist(box4ERef.current, positionRef4D.current));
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
                liniaOcupaUnaPosicio.indexOf(1) != -1 ? (liniaOcupaUnaPosicio[ liniaOcupaUnaPosicio.indexOf(1) ] = 0) : null;
                console.log("🤣 Array", liniaOcupaUnaPosicio);
                console.log("Pan3 ❌ Aixo es dist" + dist(box4ERef.current, positionRef1D.current));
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
            if (liniaOcupaUnaPosicio[0] == 0 && minimoEntre4numeros == dist(box2ERef.current, positionRef1D.current) &&dist(box2ERef.current, positionRef1D.current) < distanciaARanura) {
            setBox2E({
                left: positionRef1D.current.left,
                top:  positionRef1D.current.top,
            });

            liniaOcupaUnaPosicio.indexOf(2) != -1 ? (liniaOcupaUnaPosicio[ liniaOcupaUnaPosicio.indexOf(2) ] = 0): null;
            liniaOcupaUnaPosicio[0] = 2;
            console.log("Pan3 🐯Aixo es dist" + dist(box4ERef.current, positionRef1D.current));
            console.log("🤣 Array", liniaOcupaUnaPosicio);
            }
            else if (liniaOcupaUnaPosicio[1] == 0 &&minimoEntre4numeros == dist(box2ERef.current, positionRef2D.current) &&dist(box2ERef.current, positionRef2D.current) < distanciaARanura) {
                setBox2E({
                    left: positionRef2D.current.left,
                    top:  positionRef2D.current.top,
                });
                liniaOcupaUnaPosicio.indexOf(2) != -1? (liniaOcupaUnaPosicio[ liniaOcupaUnaPosicio.indexOf(2) ] = 0): null;
                liniaOcupaUnaPosicio[1] = 2;

                console.log("Pan3 🙅‍♂️ Aixo es dist" + dist(box3ERef.current, positionRef2D.current));
                console.log("🤣 Array", liniaOcupaUnaPosicio);
            }
            else if (liniaOcupaUnaPosicio[2] == 0 &&minimoEntre4numeros == dist(box2ERef.current, positionRef3D.current) &&dist(box2ERef.current, positionRef3D.current) < distanciaARanura) {
                setBox2E({
                    left: positionRef3D.current.left,
                    top:  positionRef3D.current.top,
                });
                liniaOcupaUnaPosicio.indexOf(2) != -1? (liniaOcupaUnaPosicio[ liniaOcupaUnaPosicio.indexOf(2) ] = 0): null;
                liniaOcupaUnaPosicio[2] = 2;
                console.log("Pan3 Ⓜ️ Aixo es dist" + dist(box4ERef.current, positionRef3D.current));
                console.log("🤣 Array", liniaOcupaUnaPosicio);
            }
            else if (liniaOcupaUnaPosicio[3] == 0 && minimoEntre4numeros == dist(box2ERef.current, positionRef4D.current) &&dist(box2ERef.current, positionRef4D.current) < distanciaARanura) {
                setBox2E({
                    left: positionRef4D.current.left,
                    top:  positionRef4D.current.top,
                });
                liniaOcupaUnaPosicio.indexOf(2) != -1 ? (liniaOcupaUnaPosicio[ liniaOcupaUnaPosicio.indexOf(2) ] = 0) : null;
                liniaOcupaUnaPosicio[3] = 2;
                console.log("Pan3 ©️ Aixo es dist" + dist(box4ERef.current, positionRef4D.current));
                console.log("🤣 Array", liniaOcupaUnaPosicio);
            }
            else {
            setBox2E({
                left: positionRef2E.current.left,
                top:  positionRef2E.current.top,
            });
            box2EFinal.current = {left: positionRef2E.current.left,top:  positionRef2E.current.top,};
            
            liniaOcupaUnaPosicio.indexOf(2) != -1? (liniaOcupaUnaPosicio[ liniaOcupaUnaPosicio.indexOf(2) ] = 0): null;
            console.log("🤣 Array", liniaOcupaUnaPosicio);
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
            if ( liniaOcupaUnaPosicio[0] == 0 && minimoEntre4numeros== dist(box3ERef.current, positionRef1D.current) && dist(box3ERef.current, positionRef1D.current) < distanciaARanura) {
              setBox3E({
                    left:positionRef1D.current.left,
                    top:positionRef1D.current.top,
                });
              
                liniaOcupaUnaPosicio.indexOf(3) != -1 ? liniaOcupaUnaPosicio[ liniaOcupaUnaPosicio.indexOf(3)]=0 : null;
                liniaOcupaUnaPosicio[0]=3;
                console.log("Pan3 🐯Aixo es dist"+dist(box4ERef.current, positionRef1D.current));
                console.log("🤣 Array",liniaOcupaUnaPosicio);
            }
            else if (liniaOcupaUnaPosicio[1] == 0 && minimoEntre4numeros== dist(box3ERef.current, positionRef2D.current) && dist(box3ERef.current, positionRef2D.current) < distanciaARanura) {
              setBox3E({
                    left:positionRef2D.current.left,
                    top:positionRef2D.current.top,
                });
                
                liniaOcupaUnaPosicio.indexOf(3) != -1 ? liniaOcupaUnaPosicio[ liniaOcupaUnaPosicio.indexOf(3)]=0 : null;
                liniaOcupaUnaPosicio[1]=3;
                console.log("Pan3 🙅‍♂️ Aixo es dist"+dist(box3ERef.current, positionRef2D.current));
                console.log("🤣 Array",liniaOcupaUnaPosicio);
            }
            else if (liniaOcupaUnaPosicio[2] == 0 &&minimoEntre4numeros== dist(box3ERef.current, positionRef3D.current) && dist(box3ERef.current, positionRef3D.current) < distanciaARanura) {
              setBox3E({
                    left:positionRef3D.current.left,
                    top:positionRef3D.current.top,
                });
                
                liniaOcupaUnaPosicio.indexOf(3) != -1 ? liniaOcupaUnaPosicio[ liniaOcupaUnaPosicio.indexOf(3)]=0 : null;
                liniaOcupaUnaPosicio[2]=3;
                console.log("Pan3 Ⓜ️ Aixo es dist"+dist(box4ERef.current, positionRef3D.current));
                console.log("🤣 Array",liniaOcupaUnaPosicio);
            }
            else if (liniaOcupaUnaPosicio[3] == 0 && minimoEntre4numeros== dist(box3ERef.current, positionRef4D.current) && dist(box3ERef.current, positionRef4D.current) < distanciaARanura) {
                    setBox3E({
                        left:positionRef4D.current.left,
                        top:positionRef4D.current.top,
                    });
                 
                liniaOcupaUnaPosicio.indexOf(3) != -1 ? liniaOcupaUnaPosicio[ liniaOcupaUnaPosicio.indexOf(3)]=0 : null;
                liniaOcupaUnaPosicio[3]=3;
                console.log("Pan3 ©️ Aixo es dist"+dist(box4ERef.current, positionRef4D.current));
                console.log("🤣 Array",liniaOcupaUnaPosicio);
            }
            else {
                
                setBox3E({
                    left:positionRef3E.current.left,
                    top:positionRef3E.current.top,
                });
                 box3EFinal.current = {left:positionRef3E.current.left, top:positionRef3E.current.top};
                liniaOcupaUnaPosicio.indexOf(3) != -1 ? liniaOcupaUnaPosicio[ liniaOcupaUnaPosicio.indexOf(3)]=0 : null;
                
                console.log("🤣 Array",liniaOcupaUnaPosicio);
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
            if ( liniaOcupaUnaPosicio[0] == 0 && minimoEntre4numeros== dist(box4ERef.current, positionRef1D.current) && dist(box4ERef.current, positionRef1D.current) < distanciaARanura) {
              setBox4E({
                    left:positionRef1D.current.left,
                    top:positionRef1D.current.top,
                });
                liniaOcupaUnaPosicio.indexOf(3) != -1 ? liniaOcupaUnaPosicio[ liniaOcupaUnaPosicio.indexOf(4)]=0 : null;
                liniaOcupaUnaPosicio[0]=4;
                console.log("Pan4 🐯Aixo es dist"+dist(box4ERef.current, positionRef1D.current));
                console.log("🤣 Array",liniaOcupaUnaPosicio);
            }
            else if ( liniaOcupaUnaPosicio[1] == 0 && minimoEntre4numeros== dist(box4ERef.current, positionRef2D.current) && dist(box4ERef.current, positionRef2D.current) < distanciaARanura) {
              setBox4E({
                    left:positionRef2D.current.left,
                    top:positionRef2D.current.top,
                });
                liniaOcupaUnaPosicio.indexOf(4) != -1 ? liniaOcupaUnaPosicio[ liniaOcupaUnaPosicio.indexOf(4)]=0 : null;
                liniaOcupaUnaPosicio[1]=4;
                console.log("Pan4 🙅‍♂️ Aixo es dist"+dist(box4ERef.current, positionRef2D.current));
                console.log("🤣 Array",liniaOcupaUnaPosicio);
            }
            else if (liniaOcupaUnaPosicio[2] == 0 && minimoEntre4numeros== dist(box4ERef.current, positionRef3D.current) && dist(box4ERef.current, positionRef3D.current) < distanciaARanura) {
                setBox4E({
                    left:positionRef3D.current.left,
                    top:positionRef3D.current.top,
                });
                liniaOcupaUnaPosicio.indexOf(4) != -1 ? liniaOcupaUnaPosicio[ liniaOcupaUnaPosicio.indexOf(4)]=0 : null;
                liniaOcupaUnaPosicio[2]=4;
                console.log("Pan 4 Ⓜ️ Aixo es dist"+dist(box4ERef.current, positionRef3D.current));
                console.log("🤣 Array",liniaOcupaUnaPosicio);
            }
            else if (liniaOcupaUnaPosicio[3] == 0 && minimoEntre4numeros== dist(box4ERef.current, positionRef4D.current) && dist(box4ERef.current, positionRef4D.current) < distanciaARanura) {
                setBox4E({
                    left:positionRef4D.current.left,
                    top:positionRef4D.current.top,
                });
                liniaOcupaUnaPosicio.indexOf(4) != -1 ? liniaOcupaUnaPosicio[ liniaOcupaUnaPosicio.indexOf(4)]=0 : null;
                liniaOcupaUnaPosicio[3]=4;
                console.log("🤣 Array",liniaOcupaUnaPosicio);
                console.log("Pan4 ©️ Aixo es dist"+dist(box4ERef.current, positionRef4D.current));
            }
            else {
                 setBox4E({
                    left:positionRef4E.current.left,
                    top:positionRef4E.current.top,
                });
                liniaOcupaUnaPosicio.indexOf(4) != -1 ? liniaOcupaUnaPosicio[ liniaOcupaUnaPosicio.indexOf(4)]=0 : null;
                box4EFinal.current = {left:positionRef4E.current.left, top:positionRef4E.current.top};
             
                console.log("🤣 Array",liniaOcupaUnaPosicio);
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
               Hola bona Tarda
              </Text>
      <Svg style={StyleSheet.absoluteFill} pointerEvents="none">
        <Line x1={x1} y1={y1} x2={positionRef1E.current.left + heightBoxElement/2} y2={positionRef1E.current.top + widthBoxElement/2} stroke="black" strokeWidth={2} />
      </Svg>
      <Svg style={StyleSheet.absoluteFill} pointerEvents="none">
        <Line x1={x2} y1={y2} x2={positionRef2E.current.left + heightBoxElement/2} y2={positionRef2E.current.top + widthBoxElement/2} stroke="black" strokeWidth={2} />
      </Svg>
      <Svg style={StyleSheet.absoluteFill} pointerEvents="none">
        <Line x1={x3} y1={y3} x2={positionRef3E.current.left + heightBoxElement/2} y2={positionRef3E.current.top + widthBoxElement/2} stroke="black" strokeWidth={2} />
      </Svg>
       <Svg style={StyleSheet.absoluteFill} pointerEvents="none">
        <Line x1={x4} y1={y4} x2={positionRef4E.current.left + heightBoxElement/2} y2={positionRef4E.current.top + widthBoxElement/2} stroke="black" strokeWidth={2} />
      </Svg>

      {/* Boxes */}
      {/*Caja1*/}
      <View
        style={[styles.box,styles.extremlinea, {top:box1E.top,left:box1E.left,zIndex: 100,}]}
        {...pan1E.panHandlers}
      >
        <Text>hola</Text>
      </View>
          <View
        style={[styles.box,styles.extremlinea,{top:box2E.top,left:box2E.left,zIndex: 100,}]}
         {...pan2E.panHandlers}
      >
        <Text>hola</Text>
      </View>
      <View
        style={[styles.box,styles.extremlinea,{top:box3E.top,left:box3E.left,zIndex: 100,}]}
         {...pan3E.panHandlers}
      >
        <Text>hola</Text>
      </View>
        <View
        style={[styles.box,styles.extremlinea,{top:box4E.top,left:box4E.left,zIndex: 100,}]}
         {...pan4E.panHandlers}
      >
        <Text>hola</Text>
      </View>


      {/**Punts de referència */}
      <View style={[{justifyContent: 'center', flexDirection:'column',height:'100%',position:'absolute',top:0,left:INIT_A2.left}]}>
            <View
                ref={contenidorResposta1E}
                style={[ styles.boxFixa, { zIndex:30}]}
            />
            <View
               
                style={[ styles.boxSombra, { width:positionRef1E.current.width, height:positionRef1E.current.height, top:positionRef1E.current.top +4, left:positionRef1E.current.left-positionRef1E.current.width/2}]}
            />
            <View
                ref={contenidorResposta2E}
                style={[styles.boxFixa, { zIndex:30}]}
            />
             <View
               
                style={[ styles.boxSombra, { width:positionRef2E.current.width, height:positionRef2E.current.height, top:positionRef2E.current.top +4, left:positionRef2E.current.left-positionRef2E.current.width/2}]}
            />
            <View
                ref={contenidorResposta3E}
                style={[styles.boxFixa, { zIndex:30}]}
            />
              <View
               
                style={[ styles.boxSombra, { width:positionRef3E.current.width, height:positionRef3E.current.height, top:positionRef3E.current.top +4, left:positionRef3E.current.left-positionRef3E.current.width/2}]}
            />
            <View
                ref={contenidorResposta4E}
                style={[styles.box, styles.boxFixa, { zIndex:30}]}
            />
              <View
               
                style={[ styles.boxSombra, { width:positionRef4E.current.width, height:positionRef4E.current.height, top:positionRef4E.current.top +4, left:positionRef4E.current.left-positionRef4E.current.width/2}]}
            />
      </View>
      {/**Fi punts de referència columna esquerra */}
      {/**Inici punts de referència columna dreta */}
      <View style={[{justifyContent: 'center', flexDirection:'column',height:'100%',position:'absolute',top:0,left:INIT_A2.left}]}>
        <View
            ref={contenidorResposta1D}
            style={[styles.box, styles.boxB, { left: boxB.left, width: boxB.width, height: boxB.height }]}
    
        />
            <View
            ref={contenidorResposta2D}
            style={[styles.box, styles.boxB, { left: boxB.left, width: boxB.width, height: boxB.height }]}
    
        />
            <View
                ref={contenidorResposta3D}
            style={[styles.box, styles.boxB, { left: boxB.left, width: boxB.width, height: boxB.height }]}
    
        />
                <View
                ref={contenidorResposta4D}
            style={[styles.box, styles.boxB, {  left: boxB.left, width: boxB.width, height: boxB.height }]}
    
        ></View>
       </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1,    backgroundColor: '#333645', },
  extremlinea: {
     opacity: 0.0001,
  },
    title: {
    fontSize: 28,
    letterSpacing:-1.1,
    fontFamily:'Rubik-Black',
    marginBottom: 10,
    top: 0,
    marginTop:SCREEN_H*0.05 + Constants.statusBarHeight,
    color:'white',
    textAlign: 'center',
  },
  boxFixa:{
    width: 80,
    height: 80,
    marginTop:20,
    backgroundColor: 'red',
    borderRadius: 8 ,
    position:'relative',
    backgroundColor: '#8afa9d'
  },
  boxSombra:{
    position: 'absolute',
    backgroundColor: '#3CB44C',
    borderRadius: 8 ,
  },
  box: { position: 'absolute', borderRadius: 8 , backgroundColor:'yellow', width: 80, height: 80, alignItems: 'center', justifyContent: 'center' },
  boxA: { position: 'relative',backgroundColor: '#4CAF50',top: 60 + Constants.statusBarHeight },
  boxB: { 
    backgroundColor: '#2196F3',
    width: 80,
    height: 80,
   
    borderRadius: 8 ,
    position:'relative',


   },
});

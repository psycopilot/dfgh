import MatchColumns from './Cybercomponents/FillInTheBlank.jsx';
import Other from './Cybercomponents/RelacionarElementos.jsx';
import Explicacio from './Cybercomponents/Explanation.jsx';
import EpicCalling from './Cybercomponents/EpicCalling.jsx';
import Objectius from './Cybercomponents/objectius.jsx';
import ScrollVertical from './Cybercomponents/ScrollVertical.jsx';
import PokemonGo from './Cybercomponents/PokemonGo.jsx';
import FillInTheBlank from './Cybercomponents/FillInTheBlank.jsx';
import MedidasProteccion from './Cybercomponents/medidasproteccion.jsx';
import Animation from './Cybercomponents/Animation.jsx';
import RelacionarElementos from './Cybercomponents/RelacionarElementos.jsx';
import Colors from "./colors";
import React, {useRef, useState, useEffect, useCallback} from 'react';
import { View, Text, StyleSheet, Button,  UIManager, Dimensions,findNodeHandle, ScrollView,TouchableWithoutFeedback,TouchableOpacity, FlatList,Animated } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Constants from "expo-constants";
import { Ionicons, MaterialIcons, FontAwesome, Entypo } from '@expo/vector-icons';
const provaObjecte = {
  title: "Select all the options below that can help protect you from dictionary attacks",
  resposta1: "Creating long passwords",
  resposta2: "Avoid obvious passwords with personal information",
  resposta3: "Turn on two-factor authentication (2FA)",
  resposta4: "Use a password manager",
  comprovacio:"5123",
};
const { width: SCREEN_W, height: SCREEN_H } = Dimensions.get('window');
export default function MyComponent() {
    const positionRef = useRef({ left: 0, top: 0 });
    const contenidorResposta1 = useRef(null);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [ombraCorrect, setOmbraCorrect] = useState(true);
    const [ombraIncorrect, setOmbraIncorrect] = useState(true);
    const [hasScrollEnded, setHasScrollEnded] = useState(false); // ⬅️ aquí tu useState
    const translatey = useRef(new Animated.Value(0)).current; 
    
    const translateyIncorrect = useRef(new Animated.Value(0)).current; 
    const handleScrollEnd = () => {
      setHasScrollEnded(true);
      console.log("✅ Scroll ha terminado");
    };
    function Component1({ position, title }) { /* ... */ return <Animation/>; }
    function Component2({ position, questionId }) { /* ... */ return <PokemonGo/>; }
    function Component3({ position, score }) { /* ... */ return <Objectius/>; }
    function Component4({ position, score }) { /* ... */ return <MedidasProteccion/>; }
    function Component5({ position, score }) { /* ... */ return <RelacionarElementos  informacioPregunta={provaObjecte} haResposCorrectament={setHaResposCorrectament} haResposIncorrectament={setHaResposIncorrectament} canviPos={hasScrollEnded} />; }
    function Component6({ position, score }) { /* ... */ return <FillInTheBlank informacioPregunta={provaObjecte} haResposCorrectament={setHaResposCorrectament} haResposIncorrectament={setHaResposIncorrectament} canviPos={hasScrollEnded} />; }
    function Component7({ position, score }) { /* ... */ return <Animation/>; }
    const { height: H } = Dimensions.get('window');
    const data = [
      { key: 'hola',  component: Component1, props: { score: 10 } },
      { key: 'intro',   component: Component2,  props: { title: 'Bienvenida' } },
      { key: 'quiz',    component: Component3,   props: { questionId: 7 } },
      { key: 'result',  component: Component6, props: { score: 10 } },
      { key: 'holi',  component: Component4, props: { score: 10 } },
      { key: 'holass',  component: Component5, props: { scoreS: 10 } },
    ];
    useEffect(() => {
      console.log("currentIndex ha cambiado 🥰🥰🥰🥰🥰:", currentIndex);
    }, [currentIndex]);
    const listRef = useRef(null);
    const [haResposCorrectament, setHaResposCorrectament] = useState(false);

   
  const [haResposIncorrectament, setHaResposIncorrectament] = useState(0);
   // Estado que gobierna el bloqueo del scroll táctil
   const [isScrollEnabled, setIsScrollEnabled] = useState(true);
   // Funciones para bloquear/desbloquear
   const lockScroll   = () => setIsScrollEnabled(false);
   const unlockScroll = () => setIsScrollEnabled(true);
   const toggleScroll = () => setIsScrollEnabled(s => !s);
   // Tu posición semántica 1 / 0 / -1
   const getPos = useCallback(
     (i) => (i < currentIndex ? 1 : i === currentIndex ? 0 : -1),
     [currentIndex]
   );
    const handle = findNodeHandle(contenidorResposta1.current);
    if (handle) {
        UIManager.measureInWindow(handle, (x, y, width, height) => {
          console.log('AvisVerd.left (x):', x);
          console.log('Avis.top (y):', y);
          console.log('Avis.width:', width);
          console.log('Avisheight:', height);
          const statusbar = Constants.statusBarHeight + y;
          positionRef.current = { left: x, top: statusbar -height/2 };
          // Aquí puedes guardar x e y en una variable de estado o ref
        });
      }
      else{
        console.log("esto es handle",handle)
      }
   function handleNext(){
     console.log("handleNext");
     animateToCorrect(300);
    {/* console.log("handleNext");
     Animated.timing(translatey, {
      toValue: 200,         // Baja hasta su posición original
      duration: 1000,      // Medio segundo
      useNativeDriver: true, // Mucho más fluido
     }).start();
     setTimeout(() => {
      setHaResposCorrectament(false);
      next();
      Animated.timing(translatey, {
      toValue: 0,         // Baja hasta su posición original
      duration: 1000,      // Medio segundo
      useNativeDriver: true, // Mucho más fluido
     }).start();
    }, 1000); * */}
     
   }
    const EPS = 0.5; // tolerancia
  const animateToCorrect = (dy) => {
  // Obtén el valor real actual y corta cualquier animación previa
  translatey.stopAnimation((current) => {
    const target = dy;
    const is200 = Math.abs(target - 80) < EPS;
    const is400 = Math.abs(target - 300) < EPS;
    // 👉 Lógica previa a la animación
    if (is200) {
      console.log("llest");

      // Si NO quieres animar cuando es 200, salte:
      // return;
    }else {
      console.log("fora", target);
      setOmbraCorrect(false);
    }
    // Luego arrancas la animación (o no, según lo anterior)
    Animated.timing(translatey, {
      toValue: target,
      duration: 350,
      useNativeDriver: true,
    }).start(({ finished }) => {
      if (finished && is200) {
              setOmbraCorrect(true);
        // Esta función se ejecuta solo si la animación terminó y target era 200
        console.log("ombra correct true");
      }
    });
  });
};

const animateToIncorrect = (dy) => {
  // Obtén el valor real actual y corta cualquier animación previa
  console.log("🫥🫥🫥");
  translateyIncorrect.stopAnimation((current) => {
    const target = dy;
    const is200 = Math.abs(target - 80) < EPS;
    const is400 = Math.abs(target - 400) < EPS;
    // 👉 Lógica previa a la animación
    if (is200 ||is400) {
      console.log("llest");
      // Si NO quieres animar cuando es 200, salte:
      // return;
    }
    else {
      console.log("ombra incorrect false", target);
      setOmbraIncorrect(false);
    }
    // Luego arrancas la animación (o no, según lo anterior)
    Animated.timing(translateyIncorrect, {
      toValue: target,
      duration: 350,
      useNativeDriver: true,
    }).start(({ finished }) => {
      if (finished && is200) {
        // Esta función se ejecuta solo si la animación terminó y target era 200
        setOmbraIncorrect(true);
        console.log("finished incorrect")
      }
    });
  });
};
    useEffect(() => {
      console.log("haresposcorrectament ha cambiado:");
      animateToCorrect(80);
    }, [haResposCorrectament]);
     useEffect(() => {
      console.log("Ombra incorrect", ombraIncorrect);
    
    }, [ombraIncorrect]);
      useEffect(() => {
      console.log("haresposincorrectament ha cambiado:");
      animateToIncorrect(80);
      
    }, [haResposIncorrectament]);


   // Ir a un índice concreto (puedes llamar desde cualquier parte)
   const goTo = useCallback((index) => {
     if (!listRef.current) return;
     const clamped = Math.max(0, Math.min(index, data.length - 1));
     // Bloquea el gesto mientras haces el scroll programático
     lockScroll();
     listRef.current.scrollToIndex({ index: clamped, animated: true });
     setCurrentIndex(clamped);
     // Rehabilita el gesto al finalizar el movimiento
     // (onMomentumScrollEnd suele disparar tras un scroll animado)
     // Como respaldo, podrías usar un setTimeout si en tu dispositivo no se dispara.
   }, []);
   const next = () => goTo(currentIndex + 1);
   const prev = () => goTo(currentIndex - 1);
  return (
    <SafeAreaView style={styles.container}>
        <View style={{ flex: 1 }}>
          
      <FlatList
              ref={listRef}
              data={data}
              keyExtractor={(item) => item.key}
              renderItem={({ item, index }) => {
                const Comp = item.component;
                return   <View style={{ height: H }}>
                  <Comp {...item.props} position={getPos(index)} />
                </View>;
              }}
              pagingEnabled
              showsVerticalScrollIndicator={false}
              snapToInterval={H}
              decelerationRate="fast"
              getItemLayout={(_, index) => ({ length: H, offset: H * index, index })}
              // 👇 Aquí bloqueas/desbloqueas el scroll táctil
              scrollEnabled={isScrollEnabled}
              // Cuando termina el movimiento, volvemos a permitir el gesto
              onMomentumScrollEnd={() => {unlockScroll();   const timer = setTimeout(() => {
              setHasScrollEnded(prev => !prev);
    }, 1000); // 3000 ms = 3 segundos

    // Limpieza por si el componente se desmonta antes del timeout
    return () => clearTimeout(timer);}}
            />
      
         
          </View>
        {/*<Animated.View style={[styles.page, styleA]}>
            <MatchColumns haResposCorrectament={setHaResposCorrectament} haResposIncorrectament={setHaResposIncorrectament}  informacioPregunta={provaObjecte} />
         </Animated.View>
          <Animated.View style={[styles.page, styleB]}>
              <Other haResposCorrectament={setHaResposCorrectament} haResposIncorrectament={setHaResposIncorrectament} haSuperatUnNivell={haSuperatUnNivell} informacioPregunta={provaObjecte} posicio={2} />
          </Animated.View >
         {/* <EpicCalling  data={["Mensaje 1", "Mensaje 2", "Mensaje 3"]}
  style={{ width: 260 }}      // o dale flex según tu layout
  textStyle={{ color: "#333" }}/>* */}
  {/*<Explicacio/>* */}
    <Animated.View  ref={contenidorResposta1} pointerEvents={ombraCorrect ? "auto" : "none"}  style={[{height:SCREEN_H, width:SCREEN_W,zIndex: 1000, position:'absolute'},  { transform: [{ translateY: translatey }] }]} onLayout={e => {
           const { x, y, width, height } = e.nativeEvent.layout; // relativos al padre
           positionRef.current = { left: x, top: y - height / 2 };
      }} 
     >
      {ombraCorrect && 
      <TouchableWithoutFeedback onPress={() =>handleNext()}>
            <Animated.View style={[styles.popupBackdrop, {backgroundColor:'#00000043'}, { opacity: 1 }]} />
      </TouchableWithoutFeedback>
      }
          <Animated.View style={[styles.popupWrapper]}>
            <View style={styles.popupContent}>
              <View style={styles.popupIconWrapper}>
                <View style={styles.popupIconBg}>
                   <Text><FontAwesome name="check" size={24} color="white" /></Text>
                </View>
              </View>
              <Text style={styles.popupContentTitle}>Correct!</Text>
              <Text style={styles.popupContentMessage}>    
                Great job! Your answer is correct.
              </Text>
            </View>
            <TouchableOpacity
              onPress={() => setShowPopupCorrect(false)}
              style={styles.popupCloseButton}
            >
            </TouchableOpacity>
          </Animated.View>
        </Animated.View>
       <Animated.View  ref={contenidorResposta1}   pointerEvents={ombraIncorrect ? "auto" : "none"}  style={[{height:SCREEN_H, width:SCREEN_W,zIndex: 1000, position:'absolute'},  { transform: [{ translateY: translateyIncorrect }] }]} onLayout={e => {
           const { x, y, width, height } = e.nativeEvent.layout; // relativos al padre
           positionRef.current = { left: x, top: y - height / 2 };
      }} 
     > 
      {ombraIncorrect &&  
        <TouchableWithoutFeedback onPress={() =>animateToIncorrect(300)}>
            <Animated.View style={[styles.popupBackdrop, { opacity:1}]} />
        </TouchableWithoutFeedback>
      }
          <Animated.View style={[styles.wrongpopupWrapper,{ transform: [{ translateY: 0 }] },]}>
            <View style={styles.popupContent}>
              <View style={styles.popupIconWrapper}>
                <View style={styles.WrongpopupIconBg}>
                   <Text> <Entypo name="cross" size={24} color="white" /></Text>
                </View>
              </View>
              <Text style={styles.popupContentTitle}>Wrong</Text>
              <Text style={styles.popupContentMessage }>    
                     Sorry... Think again.                                    
              </Text>
            </View>
            <TouchableOpacity
              onPress={() => setShowPopupCorrect(false)}
              style={styles.popupCloseButton}
            >
            </TouchableOpacity>
          </Animated.View>
        </Animated.View>
 {/**
     <View style={styles.buttons}>
        <Button title="Ir a 200" onPress={() => animateToCorrect(300)} />
        <Button title="Ir a 0" onPress={() => animateToCorrect(80)} />
        <Button  style={{backgroundColor:'red '}} title="Ir a 200red" onPress={() => animateToIncorrect(300)} />
        <Button style={{backgroundColor:'red '}} title="Ir a 0red" onPress={() => animateToIncorrect(80)} />
      </View>
       */}
     {/* <Objectius/>*/}
    </SafeAreaView>
  );
  
}

function Page({ title, position }) {
  const { height: H } = Dimensions.get('window');
  const opacity = position === 0 ? 1 : 0.4;
  return (
    <View style={{ height: H, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: 28, fontWeight: '600', opacity }}>{title}</Text>
      <Text style={{ marginTop: 8 }}>posición: {position}</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex:1,
  },
   WrongpopupIconBg: {
    backgroundColor: Colors.vermellFosc,
    borderRadius: 24,
    padding: 12,
  },
  text: {
    backgroundColor: 'blue',
    height:SCREEN_H,
    width:SCREEN_W,
  },
   buttons: {
    position: "absolute",
    bottom:400,
    zIndex:20000,
    left: 24,
    right: 24,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  hola:{
    backgroundColor:'red',
    height:SCREEN_H,
    width:SCREEN_W,
  },
  page: {
    position: 'absolute',
    top: 0, left: 0, right: 0, bottom: 0,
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
    backgroundColor: '#00000043',
    width:'100%',
    height:'100%',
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
});

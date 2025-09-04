import React, {useState, useEffect, useRef} from 'react';
import { useRouter } from 'expo-router';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions,Image, Animated } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Constants from "expo-constants";
import { useFonts } from 'expo-font';
import Colors from "../app/colors";
import LinearGradient from "react-native-linear-gradient";
let allargada;
const { width, height } = Dimensions.get('window');
//Aquest són els 4 colors principals amb les seves formes
let ombra =['#563E72','#B48E02','#6996AC',"#B36E47"];
let lila = ['#cb9fff',"#fede67","#94d9fb","#fd9a63"];
console.log("allargadass" + allargada);
let dretaoesquerra = 1;
let primera = true;

//Constructor del cercle de la lecció
const LessonButton = ({ lessonNumber, direccion, posicio, nivells, anterior,desplasament,color }) => {
  const router = useRouter();
 // codi que tria la posició del cercle
 // Si no és la primera bola d'un apartat
  if(primera ==false || lessonNumber !=1){
  // Usage example
   if(dretaoesquerra ==1 &&primera==false){
    allargada += +0.15;
    if(allargada >= 0.31){
       dretaoesquerra = -1;
    }
   }
   else {
   allargada += -0.15;

   }
   if(allargada <=-0.349){
    dretaoesquerra = 1;
    allargada +=0.15;
  }
 }
 //Si és la primera bola d'un apartat
 else{
  primera = false;
  allargada = 0;
  console.log("això es lesson"+lessonNumber+allargada);
}
  console.log(posicio+"anterior"+anterior  +"valoractual"+ (global.nivellBusiness))
  return(
    <View>
      {/* posicio es superior a valor actual es si el cercle es més gran que el nivell del usuari, ho inutilitzi */}
      <TouchableOpacity 
        style={[styles.lesson, {backgroundColor:'white'},posicio+anterior  >= (nivellBusiness+3) && styles.pressed, {marginLeft:width*allargada, zIndex:2,}]} 
        onPress={() => {
          if (posicio + anterior>= nivells) { 
            console.log(posicio + "a" + nivells + "pos+valoractual");
          } 
          else {
            router.push(direccion);
          }
        }}>
        <Text style={[styles.lessonText,{color:Colors.Accent[color]}]}>{lessonNumber}</Text>
      </TouchableOpacity>
      <View style={[styles.lesson, posicio+anterior  < (nivellBusiness+3) &&{top:5},posicio+anterior  >= (nivellBusiness+3) && {display:'none'},{position:'absolute', backgroundColor:Colors.Accent[color], zIndex:1,marginLeft:width*allargada}]}>
        <Text style={{color:'white'}}>1</Text>
      </View>
      
    </View>
  );
}
//conjunt de cercles més títol
const LanguageLearnerApp = ({coursename, lessons1, estica, titol,anterior,color}) => {
  const [fontsLoaded] = useFonts({
           'Rubik-Bold': require('../Lato,Rubik/Rubik/static/Rubik-Medium.ttf'),
           'Rubik-Black': require('../Lato,Rubik/Rubik/static/Rubik-Italic.ttf'),
            'Rubik-Italicor': require('../Lato,Rubik/Rubik/static/Rubik-Italic.ttf'),
              'Rubik-Semibold': require('../Lato,Rubik/Rubik/static/Rubik-SemiBold.ttf'),
           'Rubik-BlackBo': require('../Lato,Rubik/Rubik/static/Rubik-Black.ttf')
            });
  const dolentatop = useRef(new Animated.Value(-height*0.2)).current;
  const [completedLevels, setCompletedLevels] = useState([]); 
  console.log("dolentatop"+dolentatop.current);
  const [points, setPoints] = useState(0);
  //Esto sirve para que el popup aparezca al cargar la pantalla
  setTimeout(() => {
    Animated.timing(dolentatop, {
      toValue: height*1 ,
      duration: 200,
      useNativeDriver: true,
    }).start();
  }, 100);
  let nivell = useRef(8);
  console.log(titol);
  var hola = 0;
 // Empty dependency array ensures this runs once after the component mounts
  console.log(nivell.current + "length");
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch the value from AsyncStorage
        const storedValue = await AsyncStorage.getItem('diet');
        allargada = 0;
        // Update the state with the retrieved value
        // setNivell(storedValue || "");
        nivell.current = 7;
        console.log("executat"+storedValue+titol);
        // Default to an empty string if storedValue is null
      } catch (error) {
        console.error('Error fetching data from AsyncStorage:', error);
        // Handle any errors here
      }
    };

    // Call the async function
    fetchData();
    const loadData = async () => {
      try {
        const savedPoints = await AsyncStorage.getItem('points');
        const savedLevels = await AsyncStorage.getItem('completedLevels');
        console.log("puntets"+savedPoints);
        if (savedPoints !== null) {
          setPoints(300);
        }
        if (savedLevels !== null) {
          setCompletedLevels(JSON.parse(savedLevels));
          
        }
      } catch (e) {
        console.log(e);
      }
    };
    const saveData = async (newPoints, newLevels) => {
      try {
        await AsyncStorage.setItem('points', newPoints.toString());
        await AsyncStorage.setItem('completedLevels', JSON.stringify(newLevels));
      } catch (e) {
        console.log(e);
      }
    };
   
    loadData();
  }, []);
  return (
    <View style={styles.container}>
      {/*coursename només ho té el primer tema de la pantalla y fa que el nom del conjunt de temes tingui el mateix color que el primer tema*/}
      {coursename != undefined && (
      <View>
        <View style={[styles.header,{backgroundColor:Colors.Accent[color]},{borderBottomColor:Colors.Ombra[color]},{borderBottomWidth:5}]}>
          <Text style={styles.headerText}>{coursename}</Text> 
          <View style={styles.puntos}>
             <Image
             source={require('../img/monedeta.png')}
             style={styles.image}
             />
             <Text style={styles.numpuntos}>{points}</Text>
          </View>  
        </View>
      </View>
      )}
      <View style={styles.main}>
        {/*títol del tema */}
        <View style={styles.titols}>
          <Text style={[styles.title,{backgroundColor:Colors.Accent[color]}]}>{titol}</Text>
          <Text style={[styles.title, {position:'absolute', top:14, backgroundColor:Colors.Ombra[color], zIndex:0}]}>{titol}</Text>
        </View>
        <View style={styles.lessonPath}>
        
          {lessons1.map((lesson, index) => {
          
            console.log("hola" + hola)
            return (
            <React.Fragment key={lesson.id}>
              <LessonButton lessonNumber={lesson.number} color={color} desplasament ={allargada}anterior={anterior} direccion={estica + (index+1).toString()} posicio={index} nivells={nivell.current} />
            </React.Fragment>
          )})}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    flex: 1,
    backgroundColor: '#0b0b11',
  },
  image:{
    width:30,
    height:30,
    top:5,

  },
  puntos:{
    top:5+Constants.statusBarHeight,
    right:15,
    position:'absolute',
 
    justifyContent:'center',
    alignitems:'center',
    alignContent:'center',
    flexDirection:'row',
    marginLeft:'auto',
  },
  numpuntos:{
    fontSize:25,
    
    marginLeft:4,
    fontFamily:'Rubik-Black',
    color:'white',
    verticalAlign:'middle',
    justifyContent:'center',
  },
  popup:{
    transition: 'all 500ms ease-out',
    position: 'absolute',
    alignItems: 'center',
    fontSize: 45,
    justifyContent: 'flex-end',
    width: '100%',
    top:height*0.2,
    height: height * 1,
    zIndex: 550,
    color: 'black',
    backgroundColor: '#333645'
  },
  header: {
    
    padding: 20,
    alignItems: 'center',
    flexDirection:'row',
    paddingTop:Constants.statusBarHeight,
    justifyContent:'center',
    shadowColor: '#629a35',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 1,
    shadowRadius: 1,
    elevation: 3,
    fontFamily:'Rubik-Black',
    zIndex: 1,
  },
  headerText: {
    color: 'white',
    top:5,
      textAlign:'center',
     flex: 1,
    fontFamily:'Rubik-BlackBo',
    letterSpacing:-0.4,
    fontSize: Colors.Tamany1,
    zIndex:5000,
  },
  scrollViewContent: {
    flexGrow: 3,
    flexShrink: 2,
    position: 'relative',
  },
  main: {
    flex: 1,
    backgroundColor: Colors.FonsDark0,
    paddingBottom: 50,
  },
  titols: {
    alignItems: 'center',
    marginTop: 20,
  },
  title: {
    textAlign: 'center',
    fontFamily:'Rubik-Semibold',
    fontSize: Colors.Tamany2,
    position: 'sticky',
    top: 9,
    zIndex: 1,
    paddingBottom: 20,
    letterSpacing:-1,
    paddingTop: 20,
    color: 'white',
    borderRadius: 17,
    padding: 12,
    flexDirection: 'row',
    height:70,
    alignItems: 'center',
    justifyContent: 'space-between',
    width: width*0.9,
  },
  lessonPath: {
    alignItems: 'center',
    top: 22,
  },
  lesson: {
    width: 90,
    height: 80,
    backgroundColor:'red',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    margin: 10,
    marginLeft:width*0.6,
    elevation: 3,
  },
  pressed: {
    textAlign: 'center',
    fontSize: 20,
    justifyContent: 'center',
    alignItems: 'center',
    margin: 10,
    borderRadius: 20,
    zIndex: 1,
    fontWeight: 'bold',
    padding:10,
    color: 'white',
    marginTop: 10,
    backgroundColor: ombra[0],
    padding: 12,
    alignItems: 'center',

    shadowColor: '#333661',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 1,
    elevation: 3,
  },
  lessonText: {
    fontFamily:'Rubik-Black',
    fontSize:28,
    width:'100%',
    textAlign:'center'
  },
  connector: {
    width: 4,
    height: 30,
    backgroundColor: 'black',
    elevation: 3,
  },
});

export default React.memo(LanguageLearnerApp);

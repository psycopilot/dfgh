import React, {useState, useEffect, useRef} from 'react';
import { useRouter } from 'expo-router';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions,Image, Animated } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Constants from "expo-constants";
//import { dolentatop } from '../app/pantallacarga';


import parseErrorStack from 'react-native/Libraries/Core/Devtools/parseErrorStack';
let allargada;
const { width, height } = Dimensions.get('window');
let ombra =['#563E72','#B48E02','#6996AC',"#B36E47"];
let lila = ['#cb9fff',"#fede67","#94d9fb","#fd9a63"];
let isUpdating = false;
console.log("allargadass" + allargada);

let dretaoesquerra = 1;
let primera = true;
const LessonButton = ({ lessonNumber, direccion, posicio, nivells, anterior,desplasament,color }) => {
  const router = useRouter();
 // console.log("allargada" + allargada);
  if(primera ==false){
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
else{
  primera = false;
  allargada = 0;
}
  
  console.log(posicio+"anterior"+anterior  +"valoractual"+ (nivells))
  return(
    <View>
      {/* posicio es superior a valor actual es si el cercle es més gran que el nivell del usuari, ho inutilitzi */}
      <TouchableOpacity 
        style={[styles.lesson, {backgroundColor:lila[color]},posicio+anterior  >= (nivells) && styles.pressed, {marginLeft:width*allargada}]} 
        onPress={() => {
          if (posicio + anterior>= nivells) { 
            console.log(posicio + "a" + nivells + "pos+valoractual");
           
          } else {
            router.push(direccion);
          }
        }}>
        <Text style={styles.lessonText}>{lessonNumber}</Text>
      </TouchableOpacity>
      <View style={[styles.lesson, posicio+anterior  < (nivells) &&{top:7},posicio+anterior  >= (nivells) && {display:'none'},{position:'absolute', backgroundColor:ombra[color], zIndex:-1,marginLeft:width*allargada}]}></View>
    </View>
  );
}



const LanguageLearnerApp = ({coursename, lessons1, estica, titol,anterior,color}) => {
  const dolentatop = useRef(new Animated.Value(-height*0.2)).current;
  const [completedLevels, setCompletedLevels] = useState([]);
  
  console.log("dolentatop"+dolentatop.current);
  const [points, setPoints] = useState(0);

  setTimeout(() => {
    Animated.timing(dolentatop, {
      toValue: height*1 ,
      duration: 200,
      useNativeDriver: true,
    }).start();
  }, 100);
  let nivell = useRef(2);
  console.log(titol);
  var hola = 0;
  const [isLoading, setIsLoading] = useState(true);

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
          setPoints(parseInt(savedPoints));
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
  }, []); // Empty dependency array ensures this runs once after the component mounts


  console.log(nivell.current + "length");

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.popup, styles.nosurt, { transform: [{ translateY: dolentatop }] }]} visible={true}>
        <TouchableOpacity style={{ alignItems: 'center' }}>
          <View style={styles.ampli}>
            <Text style={styles.popuptext}>Hello!</Text>
          </View>
        </TouchableOpacity>
      </Animated.View>
      {coursename != undefined && (<View >
        <View style={[styles.header,{backgroundColor:lila[color]},{borderBottomColor:ombra[color]},{borderBottomWidth:5}]}>
          <Text style={styles.headerText}>{coursename}</Text> 
          <View style={styles.puntos}>
            <View style={{flexDirection:'row',alignItems:'center'}}>
             <Image
             source={require('../img/1.png')}
             style={styles.image}
             />
             <Text style={styles.numpuntos}>{points}</Text>
            </View> 
          </View> 
        </View>
       
       </View>
      )}
      <View style={styles.main}>
        <View style={styles.titols}>
          <Text style={[styles.title,{backgroundColor:lila[color]}]}>{titol}</Text>
          <Text style={[styles.title, {position:'absolute', top:height*0.019, backgroundColor:ombra[color], zIndex:-1}]}>{titol}</Text>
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
    backgroundColor: '#0f1e47',
  },
  image:{
    width:30,
    height:30,

  },
  puntos:{
    position:'absolute',
    right:30,
    top:Constants.statusBarHeight+6,
 

    justifyContent:'center',
    alignitems:'center',
    alignContent:'center',

    flexDirection:'row',
 
  },
  numpuntos:{
    fontSize:35,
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
    backgroundColor: '#333645'},
  header: {
    backgroundColor: lila,//3e2ba4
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
    zIndex: 1,
  },
  headerText: {
    color: 'white',
    top:5,
    fontFamily:'Rubik-Black',
    letterSpacing:-0.4,
    fontSize: 35,
    zIndex:5000,

  },
  scrollViewContent: {
    flexGrow: 3,
    flexShrink: 2,
    position: 'relative',
  },
  main: {
    flex: 1,
    backgroundColor: '#333645',
  
    paddingBottom: 50,
  },
  titols: {
    alignItems: 'center',
    marginTop: 20,
  },
  title: {
    textAlign: 'center',
    fontFamily:'Rubik-Black',
    fontSize: 20,
    position: 'sticky',
    top: 9,
    zIndex: 1,
   
    paddingBottom: 20,
    letterSpacing:-1,
    paddingTop: 20,
    paddingLeft: 10,
    color: 'white',
    backgroundColor: lila,
    borderRadius: 8,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: 300,
  },
  lessonPath: {
    alignItems: 'center',
    top: 22,
  },
  lesson: {
    width: 100,
    height: 90,
    backgroundColor:lila,
    borderRadius: 50,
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
    borderRadius: 50,
    zIndex: 1,
    fontWeight: 'bold',
    padding:10,
    color: 'white',
    marginTop: 10,
    backgroundColor: ombra[0],
    padding: 12,
    alignItems: 'center',
    width: 100,
    height: 95,
    shadowColor: '#333661',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 1,
    elevation: 3,
  },
  lessonText: {
    color: 'white',
    fontFamily:'Rubik-Black',
    fontSize:35,
    
    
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

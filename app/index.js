import Barranav from '../src/main';
import { useFonts } from 'expo-font';
import AntDesign from '@expo/vector-icons/AntDesign';
import CybersecurityPresentation from '../src/alertslider';
import React, {useState, useEffect, useRef, useMemo} from "react";
import Colors from "./colors";
//import { dolentatop } from './pantallacarga';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { View, Text, StyleSheet,ScrollView, TextInput, TouchableOpacity, SafeAreaView, Dimensions,Animated, Image} from "react-native";
import { useRouter } from 'expo-router';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import EpicCalling from "./Cybercomponents/EpicCalling";
import Constants from "expo-constants";
import { supabase } from './db'

let ombra =['#563E72','#B48E02','#6996AC',"#B36E47"];
//let lila = ['#cb9fff',"#090908ff","#94d9fb","#fd9a63"];
let tronja= "#fd9a63";
let blau="#94d9fb";
let groc="#fede67";
let lila="#cb9fff";
const { width, height } = Dimensions.get('window');
let grupo =["#fede67","#cb9fff","#94dfb"];
let paraula =0;


export default function Index(){
  const [opacityValue, setOpacityValue] = useState(0.5);
  const [showEND, setShowEND] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  console.log("reincia");
  const [diapo, setDiapo] = useState(1);
  useEffect(() => {
    // Esto corre **solo al montar** este componente
    if (global.nivellBusiness === undefined) {
      global.nivellBusiness = 0;
    }
  }, []);
  const canviar = (param) => {
    setDiapo(param);
    setIsLoading((previsLoading) => !previsLoading);// Update state on press
   
    console.log("loading"+isLoading+"diapo"+diapo)
    setShowEND(false);
  };
  let alturatito = 70;
  const changeOpacity = (value) => {
    // Normalizamos el valor para que esté en el rango [0,1]
    const normalized = Math.max(0, Math.min(1, value));
    setOpacityValue(0);
  };


  const lessons1a1 = [
    {id: 1,
    number: '1',
    exercicis:[
      {
        "teoria": true,
        "title": "¿Qué es la Salud Mental?",
        "content":<> I can see you're feeling really overwhelmed right now. It's okay to feel this way.</>,
     
      },
      {
        "teoria": true,
        "title": "¿Qué es la Salud Mental?",
        "content": <>This is a panic attack. It's really scary, but you're safe. It can't hurt you. "</>,
       
      },
      {
        "teoria": true,
        "title": "¿Qué es la Salud Mental?",
        "content": <> Even though it feels intense, panic attacks can't physically harm you. They usually peak within 10 minutes and then start to fade."</>,
       
      },
      {
        "teoria": true,
        "title": "Conexión entre Cuerpo y Mente",
        "content": <>Let's take some slow, deep breaths together, okay?</>,
  
      },
    
    
      {
        "teoria": true,
        "resposta":1,
        "title": " Nutrición y Salud Mental",
        "content":<>Breathe in slowly through your nose... 1, 2, 3... and out through your mouth... 1, 2, 3</>,
      },
      {
        "teoria": true,
        "resposta":1,
        "title": "Impacto de una Dieta Pobre",
        "content":<>Another time:Breathe in slowly through your nose... 1, 2, 3... and out through your mouth... 1, 2, 3</>
      },
      {
        "teoria": true,
        "resposta":1,
        "title": "¿Qué es una Dieta Equilibrada?",
        "content":< ><Text style={{textAlign:'center'}}>Let's focus on other things. Look around you and name five things you can see:</Text>  {'\n'} 
         <View style={{ width:'100%', alignItems:'center'}}>
          <TextInput
        style={[styles.input,{marginTop:30}]}
        
        onChangeText={()=>{}}
        placeholder="Write one thing you see ..."
      /><TextInput
      style={styles.input}
      
      onChangeText={()=>{}}
      placeholder="Write one thing you see ..."
    /><TextInput
    style={styles.input}
    
    onChangeText={()=>{}}
    placeholder="Write one thing you see ..."
  /><TextInput
    style={styles.input}
    
    onChangeText={()=>{}}
    placeholder="Write one thing you see ..."
  /><TextInput
    style={styles.input}
    
    onChangeText={()=>{}}
    placeholder="Write one thing you see ..."
  /></View>

</>,
      },
      {
        "teoria": true,
        "resposta":1,
        "title": "El Rol de los Macronutrientes",
        "content":<>Can you name four things you can touch? How does each one feel? </>,
      },
      {
        "teoria": true,
        "resposta":1,
        "title": "Beneficios de una Dieta Equilibrada",
        "content":<>Feel the warmth of your hands. Are they cool or warm? Press your fingers against something nearby. What does it feel like? Is it soft, rough, or smooth?</>,
      },
      {
        "teoria": true,
        "resposta":1,
        "title": "Beneficios de una Dieta Equilibrada",
        "content":<>Is there a scent you can notice? Or maybe something you can taste? Think about those feeling and write them down.</>,
      },
   
      {
        "teoria": true,
        "resposta":1,
        "title": "Cómo Implementar una Dieta Equilibrada",
        "content":<View style={[{alignContent:'center',alignItems:'center',backgroundColor:'',width:width}]}>
                      <Text style={[{  fontSize: 36,width: width * 0.6,color:'white', fontFamily:'Rubik-Bold',height: '100%',textAlign: 'center',},{marginBottom:height*0.05}]}>Do you feel better right now?</Text>
                        <View style={[{alignContent:'center'},{alignItems:'center'},{width:500}]}>
                          <View style={[{position:'relative'},{zIndex:5},{marginBottom:height*0.05}]}> 
                            <TouchableOpacity onPress={canviar} style={[{  width: 250, height: 130, backgroundColor:lila, borderRadius: 10, position:'relative',  justifyContent: 'center', alignItems: 'center', marginVertical: 0,elevation: 3,}]}><Text style={[{fontSize:40, fontFamily:'Rubik-Bold', color:'white'}]}>Yes</Text></TouchableOpacity>
                            <TouchableOpacity style={[{  width: 250, height: 130, marginTop:5, zIndex:-1, backgroundColor:ombra[0], borderRadius: 10, position:'absolute',  justifyContent: 'center', alignItems: 'center', marginVertical: 0,elevation: 3,}]}><Text></Text></TouchableOpacity>
                           </View>
                          <View style={[{marginBottom:height*0.01}]}> 
                            <TouchableOpacity onPress={setShowEND} style={[{  width: 250, height: 130, backgroundColor:lila, borderRadius: 10, position:'relative',  justifyContent: 'center', alignItems: 'center', marginVertical: 0,elevation: 3,}]}><Text style={[{fontSize:40,fontFamily:'Rubik-Bold',color:'white'}]}>No</Text></TouchableOpacity>
                            <TouchableOpacity onPress={setShowEND} style={[{  width: 250, height: 130, marginTop:5, zIndex:-1, backgroundColor:ombra[0], borderRadius: 10, position:'absolute',  justifyContent: 'center', alignItems: 'center', marginVertical: 0,elevation: 3,}]}></TouchableOpacity>
                          </View>
                          
                        </View>
            </View>
      },
  
       
   ] },
    { id: 2, number: '2', exercicis:[  {
      "teoria": true,
      "title": "¿Qué es la Salud Mental?",
      "content":<>I can see that you're feeling really overwhelmed right now, and it's okay to feel this way. I'm here with you.</>,
   
    },
    {
      "teoria": true,
      "title": "¿Qué es la Salud Mental?",
      "content": <>These thoughts you're having can be really heavy, and I want you to know that you don’t have to go through this alone. Even though it feels like it, these feelings aren’t forever, and they don’t define you.</>,
     
    },
    {
      "teoria": true,
      "title": "¿Qué es la Salud Mental?",
      "content": <> Can you think of someone in your life who cares about you? Maybe a friend, a family member, or someone else you trust? </>,
     
    },
    {
      "teoria": true,
      "title": "¿Qué es la Salud Mental?",
      "content": <> Picture their face and how they’ve been there for you before. </>,
     
    },
    {
      "teoria": true,
      "title": "¿Qué es la Salud Mental?",
      "content": <>Try to remember a specific time when they showed you how much you matter to them.</>,
     
    },
    {
      "teoria": true,
      "resposta":1,
      "title": "El Rol de los Macronutrientes",
      "content":<>Think back to when you were a child. What were your dreams back then?  </>,
    },
    {
      "teoria": true,
      "resposta":1,
      "title": "Beneficios de una Dieta Equilibrada",
      "content":<>What did you want to be, or do, when you grew up? </>,
    },
    {
      "teoria": true,
      "resposta":1,
      "title": "Beneficios de una Dieta Equilibrada",
      "content":<>Those dreams are still a part of you. They remind us of the hope and possibilities that life can hold, even if it feels far away right now.</>,
    },
    {
      "teoria": true,
      "resposta":1,
      "title": "Beneficios de una Dieta Equilibrada",
      "content":<>Even people who seem like they have it all together go through dark times. </>,
    },
    {
      "teoria": true,
      "resposta":1,
      "title": "Beneficios de una Dieta Equilibrada",
      "content":<>Take Michael Phelps, for example—one of the greatest athletes of all time. </>,
    },
    {
      "teoria": true,
      "resposta":1,
      "title": "Beneficios de una Dieta Equilibrada",
      "content":<> Despite his success, he struggled with suicidal thoughts too.</>,
    },
    {
      "teoria": true,
      "resposta":1,
      "title": "Beneficios de una Dieta Equilibrada",
      "content":<>He’s shared openly about how hard it was, but also about how reaching out for help made a difference. </>,
    },
    {
      "teoria": true,
      "resposta":1,
      "title": "Beneficios de una Dieta Equilibrada",
      "content":<>Just like Michael Phelps found a way through his darkest moments, you can too. There’s hope, even when it feels out of reach. </>,
    },
    {
      "teoria": true,
      "resposta":1,
      "title": "Cómo Implementar una Dieta Equilibrada",
      "content":<View style={[{alignContent:'center',alignItems:'center',backgroundColor:'',width:width}]}>
                    <Text style={[{  fontSize: 36,width: width * 0.6,color:'white', fontFamily:'Rubik-Bold',height: '100%',textAlign: 'center',},{marginBottom:height*0.05}]}>Do you feel better right now?</Text>
                      <View style={[{alignContent:'center'},{alignItems:'center'},{width:500}]}>
                        <View style={[{position:'relative'},{zIndex:5},{marginBottom:height*0.05}]}> 
                          <TouchableOpacity onPress={canviar} style={[{  width: 250, height: 130, backgroundColor:lila, borderRadius: 10, position:'relative',  justifyContent: 'center', alignItems: 'center', marginVertical: 0,elevation: 3,}]}><Text style={[{fontSize:40, fontFamily:'Rubik-Bold', color:'white'}]}>Yes</Text></TouchableOpacity>
                          <TouchableOpacity style={[{  width: 250, height: 130, marginTop:5, zIndex:-1, backgroundColor:ombra[0], borderRadius: 10, position:'absolute',  justifyContent: 'center', alignItems: 'center', marginVertical: 0,elevation: 3,}]}><Text></Text></TouchableOpacity>
                         </View>
                        <View style={[{marginBottom:height*0.01}]}> 
                          <TouchableOpacity onPress={setShowEND} style={[{  width: 250, height: 130, backgroundColor:lila, borderRadius: 10, position:'relative',  justifyContent: 'center', alignItems: 'center', marginVertical: 0,elevation: 3,}]}><Text style={[{fontSize:40,fontFamily:'Rubik-Bold',color:'white'}]}>No</Text></TouchableOpacity>
                          <TouchableOpacity onPress={setShowEND} style={[{  width: 250, height: 130, marginTop:5, zIndex:-1, backgroundColor:ombra[0], borderRadius: 10, position:'absolute',  justifyContent: 'center', alignItems: 'center', marginVertical: 0,elevation: 3,}]}></TouchableOpacity>
                        </View>
                        
                      </View>
          </View>
    },
] },
    { id: 4, number: '4', exercicis:[]},
    { id: 5, number: '5' },
  
  ];
  const LessonButton = ({ lessonNumber, posicio, nivells, anterior,enviar}) => {
    const router = useRouter();
    
    return(
      <View>
        {/* posicio es superior a valor actual es si el cercle es més gran que el nivell del usuari, ho inutilitzi */}
        <TouchableOpacity 
          style={[styles.lesson, {backgroundColor:lila}]} 
          onPress={() => {
            enviar();
            if (posicio + anterior>= nivells) { 
              console.log(posicio + "a" + nivells + "pos+valoractual");
             
            } else {
              
            }
          }}>
          <Text style={styles.lessonText}>{lessonNumber}</Text>
        </TouchableOpacity>
        <View style={[styles.lesson,{top:7},{position:'absolute', backgroundColor:ombra[0], zIndex:-1}]}></View>
      </View>
    );
  }
  //Constructor del barra horitzontal allargada homepage abaix
  const HoritzontaDiv = ({ name, price, imageUrl,route }) => {
    const router = useRouter();
    return(
    <TouchableOpacity  onPress={() => router.push(route)}>
    <View style={styles.foodItem}>
      <Image source={{ uri: imageUrl }} style={styles.foodImage} />
      <View style={styles.foodDetails}>
        <Text style={styles.foodName}>{name}</Text>
        <Text style={styles.foodPrice}>{price}</Text>
      </View>
    </View>
    </TouchableOpacity>
  );
  }

  const QuadratFields = ({ emoji, name,route,backcolor, fondo}) =>{ 
    const router = useRouter();
    paraula++;
    if(paraula==3){
      paraula=0;
    }
    const pantallacarga = async()=>{
     
      console.log(dolentatop);
      Animated.timing(dolentatop, {
        toValue: 0 ,
        duration: 300,
        useNativeDriver: true,
      }).start();
      console.log("dolenta"+dolentatop.current);
      const timer = setTimeout(() => {
        console.log("dolenta"+dolentatop.toValue);
        router.push({pathname:route,params:"holeeeeee"}); 
        
      }, 601);
     
    }
    return(
    <View>
      <TouchableOpacity style={[styles.category,{backgroundColor:backcolor}]} onPress={() => { pantallacarga() }}>
          <Text style={styles.categoryIcon}>{emoji}</Text>{/*walking mobile-alt user-friends hand-holding-heart hands-helping*/}
          <Text style={styles.categoryName}>{name}</Text>
      </TouchableOpacity>
      <TouchableOpacity style={[styles.category,{backgroundColor:fondo}, {position:'absolute'}, {top:height*0.005},{zIndex:-10}]} onPress={() => router.push(route)}>
          <Text style={styles.categoryIcon}>{emoji}</Text>{/*walking mobile-alt user-friends hand-holding-heart hands-helping*/}
          <Text style={styles.categoryName}>{name}</Text>
      </TouchableOpacity>
    </View>
  );
  };
  const dolentatop = useRef(new Animated.Value(0)).current;
  if(dolentatop!=0.2){
    Animated.timing(dolentatop, {
      toValue: height*1 ,
      duration: 1,
      useNativeDriver: true,
    }).start();
  }
   //title
   const manejarAsyncStorages = async () => {
    try {
        const hola=await AsyncStorage.getItem('diet');
        await AsyncStorage.setItem('paraula', '0');
        await AsyncStorage.setItem('chat', 'true');
        await AsyncStorage.setItem('diet', "9");
        await AsyncStorage.setItem('diet', "9");
        await AsyncStorage.setItem("navbar", "false");

        if(await AsyncStorage.getItem('diet')==null){
        await AsyncStorage.setItem('diet', "9");
      }
   
    } catch (error) {
      console.error('Error al acceder a AsyncStorage:', error);
    }
  };

  manejarAsyncStorages();
  const renderLessonButtons = useMemo(() => [
    <LessonButton key="panic" lessonNumber="PANIC ATTACK" enviar={()=>{canviar(1) }} />,
    <LessonButton key="suicidal" lessonNumber="SUICIDAL THOUGHTS" enviar={()=>{canviar(2) }}  />,
    <LessonButton key="selfesteem" lessonNumber="SELF-ESTEEM DIP" />,
  ], []);
  console.log("diapo"+diapo);
    return ( 
    <SafeAreaView style={styles.container}>
        {/*botons del mig */}
        {opacityValue ==0.5 &&  (<View>
        <EpicCalling changeOpacity={changeOpacity}/>  
        <View style={[styles.opacitatAlta,{opacity:opacityValue}]}></View>
          </View>)   }
      
           
      
    
          {isLoading && diapo==1 ? <CybersecurityPresentation estic={diapo} slideos={lessons1a1[0].exercicis} surt={canviar} final={showEND} acciofinal={setShowEND}/>: null}
          {isLoading && diapo==2 ? <CybersecurityPresentation estic={diapo} slideos={lessons1a1[1].exercicis} surt={canviar} final={showEND} acciofinal={setShowEND}/>: null}
          <Animated.View style={[styles.popup,  { transform: [{ translateY: dolentatop }] }]} visible={true}>
            <TouchableOpacity style={{ alignItems: 'center' }}>
              <View style={styles.ampli}>
                <Text style={styles.popuptext}>Hello!</Text>
              </View>
            </TouchableOpacity>
          </Animated.View>
          <ScrollView contentContainerStyle={styles.scrollContent}>
                                                    <View style={styles.header}>
                                                      <Image
                                                        source={{ uri: 'https://via.placeholder.com/40' }}
                                                        style={styles.profileImage}
                                                      />
                                                      <Text style={styles.profileName}>Jenny Wilson  <TextInput
                                                      style={styles.input}
                                                      value={"a"}
                                                      onChangeText={()=>{}}
                                                      placeholder="Type a message..."
                                                    /></Text>
                                                    </View>
                                                    
                                                    <Text style={styles.title}>FIELDS</Text>
                                                    
                                                    <View style={styles.categories}>
                                                      <QuadratFields emoji={<FontAwesome5 name="walking" size={34} color="#fff" />} name="Teenagers" route="/courses/Sport" backcolor={tronja} fondo={ombra[3]} />{/**#333645 */}
                                                      <QuadratFields emoji={<FontAwesome5 name="mobile-alt" size={34} color="#fff" />} name="Business"  route="/courses/Business/inici" backcolor={blau} fondo={ombra[2]}/>
                                                      <QuadratFields emoji={<FontAwesome5 name="user-friends" size={34} color="#fff" />} name="Encara a decidir"  backcolor={groc} fondo={ombra[1]}/>
                                                      <QuadratFields emoji={<FontAwesome5 name="hand-holding-heart" size={34} color="#fff" />} name="Encara a decidir" route="/diary"  backcolor={lila} fondo={ombra[0]}/>
                                                      
                                                    </View>
                                                    <Text style={[styles.title,{marginBottom:10}]}>ALERT BUTTONS</Text>
                                                    <View style={styles.attackbuttons}>
                                                      {renderLessonButtons}
                                                    </View>
                                                    <View>
                                                      <Text style={styles.sectionTitle}>AI Mental Helper</Text>
                                                      {/*El constructor està al mateix document */}
                                                      <HoritzontaDiv
                                                        name="Loneliness assistant"
                                                        price="Talk with AI and relieve your Loneliness"
                                                        imageUrl="https://via.placeholder.com/80"
                                                        route="AItalk/chat"
                                                        />
                                                      <HoritzontaDiv
                                                        name="Mysogionistic helper"
                                                        price="6.70"
                                                        imageUrl="https://via.placeholder.com/80"
                                                        />
                                                      </View>
          </ScrollView>
   
        {!isLoading &&<Barranav />}
    </SafeAreaView>);
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.FonsDark0,
    color:'white',
    paddingTop:Constants.statusBarHeight,
  },
  opacitatAlta:{
    backgroundColor:'black',
    width:width,
    height:height + 3*Constants.statusBarHeight,
    zIndex:1001,
    
    position:'absolute',
  },
  attackbuttons:{
    flexDirection:'row',
    width:width,
    
    justifyContent:'center',
  }
  
  ,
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
  
  input:{
    fontFamily:'Rubik-Bold',
    borderWidth: 1,
    backgroundColor:'white',
    borderColor: '#333645',
    width:250,
    height:45,
    borderRadius: 10,
    marginTop:10,
    paddingHorizontal:10,
    paddingVertical: 10,
    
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
    fontSize:15,
    alignContent:'center',
    textAlign:'center',
    marginBottom:4,
  },
  scrollContent: {
    padding: '2%',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  popup:{
    transition: 'all 500ms ease-out',
    position: 'absolute',
    alignItems: 'center',
    fontSize: 45,
    justifyContent: 'flex-end',
    width: '100%',
    top:30,
    height: height * 1,
    zIndex: 550,
    color: 'black',
    backgroundColor: '#333645',},
  profileImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 10,
  },
  profileName: {
    fontSize: 16,
  },
  title: {
    fontSize: 18,
    fontFamily:'Rubik-Bold',
    marginBottom: 20,
    color:'white',
  },
  categories: {
    flexDirection: 'row',
    width:'96vw',
    flexWrap:'wrap',
    justifyContent:'space-between',
    alignItems:'center',
    alignContent:'center',
    marginBottom: 30,
   
  },
  category: {
 
    backgroundColor: '#cb9fff',//#b6f36a #fd9a63 #94dfb #fede67
    borderRadius: 8,
    padding: 10,


    height:width*0.25,
    width: width*0.45,
    margin:5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  categoryIcon: {
    fontSize: 25,
    textAlign:'center',
  
    alignItems:'center',
    marginBottom: 10,
  },
  categoryName: {
     fontSize: 12,

    fontFamily:'Rubik-Black',
    color: 'white',
    textAlign:'center',
  },
  sectionTitle: {
    fontSize: 20,
    color:'white',
    fontWeight: 'bold',
    marginBottom: 15,
  },
  foodItem: {
    flexDirection: 'row',
    backgroundColor: '#333645',
    borderRadius: 15,
    color:'white',
    padding: 10,
    marginBottom: 10,
  },
  foodImage: {
    width: 80,
    height: 80,
    borderRadius: 10,
    marginRight: 10,
  },
  foodDetails: {
    justifyContent: 'center',
  },
  foodName: {
    fontSize: 16,
    fontWeight: 'bold',
    color:'white',
    marginBottom: 5,
  },
  foodPrice: {
    fontSize: 14,
    color: '#9499BB',
  },
  });
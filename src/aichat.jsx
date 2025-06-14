import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, TextInput, TouchableOpacity, Image, FlatList, StyleSheet, Dimensions } from 'react-native';
import Constants from "expo-constants";
import { useRouter, useSegments } from 'expo-router';
import Ionicons from '@expo/vector-icons/Ionicons';
import AntDesign from '@expo/vector-icons/AntDesign';
import Groq from "groq-sdk";
import AsyncStorage from '@react-native-async-storage/async-storage';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
const { width, height } = Dimensions.get('window');
let ombra = ['#563E72', '#B48E02', '#6996AC', "#B36E47"];
let lila = ['#333645', "#fede67", "#94d9fb", "#fd9a63"];
let number = 0;

const ChatComponents = ({Torna, obrirchat, Cerrarpopup,funciotorna}) => {
  const [messages, setMessages] = useState([]);
  let [filteredMessages, setFilteredMessages] = useState([]);
  
  const router = useRouter();
  const [desapareixer, setDesapareixer] = useState(false);
  const [menu, setMenu] = useState(true);
  const [inputText, setInputText] = useState('');
  const [laid,setLaid] = useState();
  useEffect(() => {
    const loadCurrentId = async () => {
      try {
       
        setLaid(1);
       
      } catch (error) {
        console.error('Error loading currentId from AsyncStorage:', error);
      }
    };

    loadCurrentId();
  }, []);
  const Analisiconversació = useCallback(async () => {
    const groq = new Groq({ apiKey: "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" });
    try {
      const chatCompletion = await groq.chat.completions.create({
        messages: [
          {
            role: "user",
            content:"Responde en menos de 3 palabras sin comillas solamente con el estado de ánimo del paciente: 'Happy', 'Sad', 'Angry', 'Sick' o 'In love' según la conversación"+ JSON.stringify(messages),
          },
        ],
        model: "llama-3.1-70b-versatile",
      });
     
      return chatCompletion.choices[0]?.message?.content || "";
     
    } catch (error) {
      console.error("Error fetching Groq response:", error);
      return "Sorry, I couldn't process that message.";
    }
  }, []);
  const Resumconvers = useCallback(async () => {
    const groq = new Groq({ apiKey: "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" });
    try {
      const chatCompletion = await groq.chat.completions.create({
        messages: [
          {
            role: "user",
            content:"Haz un resumen de lo que ha dicho el paciente en menos de 50 palabras (hablando en segunda persona singular). Empezando con 'Hoy..."+ JSON.stringify(messages),
          },
        ],
        model: "llama3-8b-8192",
      });
     
      return chatCompletion.choices[0]?.message?.content || "";
     
    } catch (error) {
      console.error("Error fetching Groq response:", error);
      return "Sorry, I couldn't process that message.";
    }
  }, []);
  const manejarAsyncStorage = async () => {
    try {
      console.log("torna"+Torna);
      if( Torna == undefined){
        router.back();
      
        console.log("aaas"+Torna);
    }
    else{
      console.log("eaaas");
        setDesapareixer(true);
      
        obrirchat();
        const info = await Analisiconversació();
        const info2 = await Resumconvers();
        console.log("Aquesta és l'emoció"+info);
        console.log("Aquesta és l'explicació"+info2);
        setTimeout(() => {
          funciotorna( info,info2);
        }, 1000);
        
        
    }
    } catch (error) {
      console.error('Error al acceder a AsyncStorage:', error);
    }
  };
  const fetchGroqResponse = useCallback(async () => {
    const groq = new Groq({ apiKey: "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" });
    try {
      const chatCompletion = await groq.chat.completions.create({
        messages: [
          {
            role: "user",
            content:"Actúa como si fueras un amigo que quiere ayudar a tu amigo dándole consejos en español. Recuerda que eres una ia y no digas que vas a hacer cosas físicas.haz como que le estás ayudando porque esta pasando un mal momento psicólogico, si te dice que se quiere morir, pregúntale por qué y dile que busque ayuda. Esta ha sido la conversación:"+ JSON.stringify(messages)+". Responde:",
          },
        ],
        model: "llama-3.1-8b-instant",
      });
      console.log("eeeee"+JSON.stringify(messages));
      return chatCompletion.choices[0]?.message?.content || "";
    } catch (error) {
      console.error("Error fetching Groq response:", error);
      return "Sorry, I couldn't process that message.";
    }
  }, []);
 

  const sendMessage = async ({param}) => {
    console.log("input texts"+typeof param);
   
    if (inputText.trim() !== '' ) {
      // Add user message
      
      console.log("input text" + param+inputText.trim());
      
      messages.push({ id: messages.length, text: inputText, sender: 'paciente' });
      setMenu(false);
      setInputText('');
      const filterMessages = (messages) => {
        return messages
          .filter(message => message.sender === "paciente" || message.sender === "Tú")
          .map(({ sender, text }) => ({ sender, text }));
      };
      
      // Applying the function
      setFilteredMessages(messages);
      // Fetch AI response
      const aiResponse = await fetchGroqResponse(inputText);

      // Add AI message
      messages.push({ id: messages.length, text: aiResponse, sender: 'Tú' });
      setLaid(laid+2);
      
     
      console.log(messages);
      console.log(filteredMessages);
    }
    
  };

  const renderMessage = useCallback(({ item }) => (
    <View style={[styles.messageBubble, item.sender === 'paciente' ? styles.userMessage : styles.otherMessage]}>
      <Text style={styles.messageText}>{item.text}</Text>
    </View>
  ), []);

  return (
    <View style={[styles.container, desapareixer && styles.none ]}>
      {/**Assistant inici */}
      <View style={[styles.topbar,{backgroundColor:lila[number]}]}>
       <TouchableOpacity style={[styles.returnboton]} onPress={manejarAsyncStorage} ><AntDesign name="arrowleft" size={28} color="white" /></TouchableOpacity>
       
       <Image
        source={require('./persona.png')}
        style={styles.image}
        />
        <View style={[{width:width*0.3},{marginBottom:width*0.13},{marginLeft:width*0.04}]}><Text style={styles.username}>Loneliness assistant</Text>
        <Text style={[styles.userdescript,{marginTop:25}]}>Necesitas</Text>
        </View>
      </View>
           {/**Assistant final */}
         {menu &&<View style={styles.recomen}>
            <View style={styles.divisio}>
             <TouchableOpacity  style={[styles.idees,{marginRight:10}]} onPress={()=>{setInputText("Tengo problemas de ansiedad"); sendMessage("Tengo problemas de ansiedad")}}><Text style={styles.textoss}><FontAwesome6 name="brain" size={24} color="#fd9a63" />{'\n'}Tengo problemas de ansiedad</Text></TouchableOpacity>
             <TouchableOpacity style={[styles.idees,{marginLeft:10}]} onPress={()=>{setInputText("Me siento solo"); sendMessage("Me siento solo")}}><Text style={styles.textoss}><MaterialIcons name="man" size={25} color="#94d9fb" />{'\n'}Me siento solo</Text></TouchableOpacity>
           </View>
           <View style={styles.divisio}>
             <TouchableOpacity style={[styles.idees,{marginRight:10}]} onPress={()=>{setInputText("He roto con mi pareja"); setTimeout(() => { sendMessage("He roto con mi pareja")}, 2000);}}><Text style={styles.textoss}><FontAwesome5 name="heart-broken" size={24} color="#fede67" />{'\n'}He roto con mi pareja</Text></TouchableOpacity>
             <TouchableOpacity style={[styles.idees,{marginLeft:10}]}  onPress={()=>{setInputText("No me gusta mi cuerpo"); sendMessage("No me gusta mi cuerpo")}}><Text style={[styles.textoss,]}><Ionicons name="body" size={18} color="#cb9fff" />{'\n'}No me gusta mi cuerpo</Text></TouchableOpacity>
           </View>
          </View> }
        
      <FlatList
        data={messages}
        renderItem={renderMessage}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.chatContainer}
      />
 
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          value={inputText}
          onChangeText={setInputText}
          placeholder="Type a message..."
        />
        <TouchableOpacity style={[styles.sendButton, { backgroundColor: ombra[number] }]} onPress={sendMessage}>
          <Text style={[styles.sendButtonText, { backgroundColor: ombra[number] }]}>Send</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

// ... styles ...


const styles = StyleSheet.create({
  container: {
    flex: 1,
    
    marginTop:Constants.statusBarHeight,
    backgroundColor: '#232531',
  },
  textoss:{
    color:'#9499BB',
    marginTop:3,
    width:width*0.34,
    fontSize:18,
    letterSpacing:-1,

  },
  recomen:{
    alignItems:'center',
    justifyContent:'center',
    height:height*0.7,

  },
  divisio:{
    justifyContent:'center',
    flexDirection:'row',
  },
  idees:{
    width:width*0.42,
    marginTop:9,
    paddingTop:10,
    height:width*0.3,
    backgroundColor:'#232531',
    borderRadius:10,
    alignItems:'center',
    borderWidth:2,
    borderColor:'#363636',
  },
  none:{display:'none'},
  ample:{width},
  image:{
    width:width*0.12,
    height:width*0.12,
    borderRadius:25,
  },
  username:{
     position:'absolute',
     fontSize:19,
     color:'white',
     fontWeight:'bold',
     width:width*0.5,
      },
  userdescript:{
        position:'absolute',
        fontSize:15,
        color:'#9499BB',
        width:width*0.5,
      
       },      
  userimage:{
  
   width:width*0.1,
   marginLeft:width*0.01,
   borderRadius:25,
   height:width*0.1,
  },    
  returnboton:{
    width:width*0.1,
    marginLeft:width*0.02,
    marginRight:width*0.01,
    marginTop:width*0.01,
    borderRadius:20,
    height:width*0.1,
    alignItems:'center',
    justifyContent:'center',
    marginBottom:4,
    
  },
  topbar:{
     
        width:width,
        flexDirection:'row',
        alignItems:'center',
        height:height*0.087,
        position:'relative',
        overflow:'hidden',
  
        zIndex:1,
  },
  chatContainer: {
    padding: 10,
    paddingBottom:height*0.09,
    
  },
  messageBubble: {
    maxWidth: '80%',
    padding: 10,
    borderRadius: 20,
    marginBottom: 10,
  },
  userMessage: {
    alignSelf: 'flex-end',
    backgroundColor: '#dcf8c6',
  },
  otherMessage: {
    alignSelf: 'flex-start',
    backgroundColor: '#ffffff',
  },
  messageText: {
    fontSize: 16,
  },
  inputContainer: {
    flexDirection: 'row',
    padding: 10,
    position:'absolute',
    bottom:0,
    
  },
  input: {
    flex: 1,
    borderWidth: 1,
    backgroundColor:'white',
    borderColor: '#333645',
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 10,
    marginRight: 10,
  },
  sendButton: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#075e54',
    borderRadius: 20,
    paddingHorizontal: 15,
  },
  sendButtonText: {
    color: '#ffffff',
    fontSize: 16,
  },
});

export default ChatComponents;
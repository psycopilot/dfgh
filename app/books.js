import React, { useState, useEffect, useRef } from 'react';
import { 
  View, 
  Animated,
  FlatList, 
  Image, 
  StyleSheet, 
  Dimensions, 
  TouchableOpacity, 
  Text, 
  Alert 
} from 'react-native';
import Barranav from '../src/main';
import Colors from "./colors";
import Fontisto from '@expo/vector-icons/Fontisto';
import { useFonts } from 'expo-font';
import * as ImagePicker from 'expo-image-picker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LinearGradient } from 'expo-linear-gradient'; 
import Entypo from '@expo/vector-icons/Entypo';
import { useRouter, useSegments  } from 'expo-router';
const itemWidth =280;
const COLORS = {
  bgCard: '#1e1e25',
  bgSecondary: '#282b38',
  bgChip: '#5d42ff',
  textPrimary: '#ffffff',
  textMuted: '#aaaaaa',
};
// 1) MEDIDAS DE PANTALLA
const { width, height } = Dimensions.get('window');
const ITEM_WIDTH   = width * 0.8;
const ITEM_SPACING = (width - ITEM_WIDTH) / 2;

// 2) IMÁGENES POR DEFECTO (require)
const defaultImages = [

  require('../img/theartofinvisibility.jpg'),
  require('../img/books/book3.jpg'),
  require('../img/books/book1.jpg'),
  require('../img/books/book4.jpg'),
  require('../img/books/book5.jpg'),
  require('../img/books/book6.jpg'),
  require('../img/books/book7.jpg'),
  require('../img/books/book8.jpg'),
];
const extendedData = [
    { key: 'left-spacer' },   // Espaciador inicio
    ...defaultImages,           // Ítems reales del usuario
    { key: 'right-spacer' },  // Espaciador final
  ];
const LIMITE = 5;
const HorizontalSlider = () => {
  const data = [];                        // Evita errores si no se pasa «data»
   // Puede sobreescribirse vía props
  const outputRange = [0.8, 1.02, 0.8];
  const scrollX = useRef(new Animated.Value(0)).current;
  // 3) ESTADO: mezcla de require(...) y URIs
  const [images, setImages] = useState(defaultImages);
  
  const [hasPermission, setHasPermission] = useState(null);
  
  const [nivel, setNivel] = useState(null);
       const [fontsLoaded] = useFonts({
              'Rubik-Bold': require('../Lato,Rubik/Rubik/static/Rubik-Medium.ttf'),
              'Rubik-Black': require('../Lato,Rubik/Rubik/static/Rubik-Italic.ttf'),
              'Rubik-BlackBo': require('../Lato,Rubik/Rubik/static/Rubik-Black.ttf')
            });
  useEffect(() => {
    AsyncStorage.getItem('@nivellSuperat')
      .then(raw => {
        const num = raw !== null ? JSON.parse(raw) : 0;
        setNivel(num);
      })
      .catch(() => setNivel(0));
  }, []);
  // 4) PEDIR PERMISO
  useEffect(() => {
    (async () => {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      setHasPermission(status === 'granted');
    })();
  }, []);

  // 5) LOG DEL ESTADO PARA DEPURACIÓN
  useEffect(() => {
    console.log('Images state:', images);
  }, [images]);

  // 7) RENDER DE CADA ÍTEM: decide el source según el tipo
  const renderItem = ({ item,index }) => {
        
        const router = useRouter();
        if (item.key?.includes('spacer')) {
            return <View style={{ width: 1 }} />;
        }

    // 3.2 Interpolamos la escala: cuando el scrollX coincide con el centro
    //     del ítem, la escala alcanza el máximo (`outputRange[1]`).
    //     Desplazado un ancho a la izquierda/derecha baja al mínimo.
    const inputRange = [
      (index - 2) * itemWidth, // X cuando el ítem está un lugar a la derecha
      (index - 1) * itemWidth, // X exacto donde el ítem está centrado
      index * itemWidth,       // X cuando el ítem quedó un lugar a la izq.
    ];
    const scale = scrollX.interpolate({
      inputRange,
      outputRange,
      extrapolate: 'clamp',
    });
    return (
      <View>
        {nivel === null
        ? <Text>Cargando…</Text>
        : (
            /* UNA LÍNEA: si nivel < LIMITE muestra A, si no B */
            index > LIMITE
              ? <Animated.View style={[styles.card,{justifyContent:'center', flexDirection: 'column', alignItems: 'center' }]}> 
                    <View style={styles.WrongpopupIconBg}>
                      <Entypo name="lock" size={24} color="white" />
                    </View>
                  <Text style={[styles.popupContentTitle]}> Locked
                  </Text>
                  <Text style={[styles.popupContentSubTitle]}>You have to do level {index} to access this book. Click the button to go back.
                  </Text>
                  <TouchableOpacity style={styles.navItem} onPress={() => router.push('/provarelaciona')}>
                    <Text style={{color:'white', textAlign:'center', fontFamily:'Rubik-Bold'}}>Understood</Text>
                  </TouchableOpacity>
                  
                </Animated.View>
              : <Animated.View style={[styles.card,{transform: [{ scale }]}]  }>
                    <View
                      style={styles.imgContainer}
                    >
                       <Image
                        source={item}
                        style={styles.image}
                        resizeMode="cover"
                      />
                        <View
                          style={styles.contraPortada}
                        >
                        </View>
                        <View
                          style={styles.fulls}
                        >
                        </View>
                          <View
                          style={styles.backdrop}
                        >
                        </View>
                        <View
                          style={styles.cuadratFons}
                        >

                        </View>
              
                    </View>  
                    <View style={styles.details}>
                      <Text style={styles.title} numberOfLines={1}>
                        The art of invisibility
                      </Text>
                    </View>
                    <View style={styles.meta}>
                      <View style={styles.creator}>
                        <Image
                          source={  require('../img/descarga.png')}
                          style={styles.avatar}
                        />                     
                        <Text style={styles.creatorName}>Amazon</Text>
                      </View>
                      <View style={styles.bid}>
                        <Text style={styles.bidLabel}>Price</Text>
                        <Text style={styles.bidValue}>17.41 $</Text>
                      </View>
                    </View>
                    <Text style={{color:'white', width:'100%',textAlign:'center', fontFamily:'Rubik-Black', fontSize:20, position:'relative', marginTop:16}}>Summary</Text>
                    <Text style={[styles.popupContentSubTitle,{left:'5%',top:0, width:'90%'}]}>In The Art of Invisibility, Kevin Mitnick explains how our digital lives leave easily traceable footprints. He presents tools like encryption, VPNs, and Tor to strengthen privacy.</Text>
                    <Text style={[styles.navitem]}>
                       Go to Amazon
                    </Text>
                </Animated.View>
          )
      }
    
        </View>
    );
  };

  return (
    <View style={styles.wrapper}>
      <Text style={styles.titol}> <Fontisto name="shopping-bag" size={24} color="white" /> Cybersecurity books</Text>
      <Animated.FlatList
        data={extendedData}
        keyExtractor={(_, idx) => idx.toString()}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: ITEM_SPACING, height:height, marginTop:80 }}
        renderItem={renderItem}
          onScroll={Animated.event(
        [{ nativeEvent: { contentOffset: { x: scrollX } } }],
        { useNativeDriver: true },
      )}
      scrollEventThrottle={16} 
      />
    <Barranav />
    
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: '#15151c',
    justifyContent: 'center',
    flexDirection:'column',
    height:'100%',
   
    alignContent:'center',
  },
   titol:{
      color:'white',
      fontSize:24,
      top:60,
      left:20,
      fontFamily:'Rubik-BlackBo',

   },
   popupContentTitle: {
    fontSize: 20,
    letterSpacing:-1.1,
    fontFamily:'Rubik-Black',
    color: '#ffffff',
    marginBottom: 6,
    textAlign:'center',
  },
  popupContentSubTitle: {
    fontSize: 14,
    letterSpacing:-1.1,
    fontFamily:'Rubik-Bold',
    color: '#c5dadeff',
    marginBottom: 8,
    textAlign:'center',
  },
  WrongpopupIconBg: {

    backgroundColor: '#ff565eff',
    borderRadius: 24,
    textAlign:'center',
    flexDirection:'row',
    alignContent:'center',
    justifyContent:'center',
    padding: 12,
  },
  navitem:{
        backgroundColor:Colors.vermellClar,
        width:'100%',
        borderRadius:5,
        textAlign:'center',
        color:'white',
        fontFamily:'Rubik-Bold',
        marginTop:16,
        marginBottom:64,
        paddingVertical:9,
      },
  itemContainer: {
    width: ITEM_WIDTH*0.6,
    marginHorizontal: ITEM_SPACING / 2,
    borderRadius: 10,
    overflow: 'hidden',
  },
  subtitulo:{
    backgroundColor:'white',
    width:'100%',
    position:'absolute',
    height:height*0.1,
       borderRadius: 8 ,
    marginTop:10,
  },
  image: {
    width: '49%',
    shadowColor: '#000',
      shadowOffset: { width: 10, height: 10 },
      shadowOpacity: 1,
      shadowRadius: 6,
      height: height*0.24,
      resizeMode: 'cover',
      zIndex:4,
    borderRadius:2,
    transform: [
      { perspective: 1000 },    // profundidad de la cámara
      { rotateX: '0deg' },     // rotación en el eje X
      { rotateY: '-30deg' }      // rotación en el eje Y
    ]
  },
  cuadratFons:{
    backgroundColor:'#F38FBF',
    position:'absolute',
    borderRadius:280,
    zIndex:-1,
    left:80,
    top:100,
    width:120,
    height:120,

  },
    popupContentSubTitle: {
    fontSize: 14,
    letterSpacing:-1.1,
    fontFamily:'Rubik-Bold',
    color: '#c5dadeff',
    marginBottom: 8,
    width:'80%',
    textAlign:'center',
  },
  contraPortada:{
    width:'30%',
    position:'absolute',
    height:height*0.22,
    borderRadius:2,
    marginLeft:61,
    
    backgroundColor:'#494949ff',
     transform: [
      { perspective: 1000 },    // profundidad de la cámara
      { rotateX: '0deg' },     // rotación en el eje X
      { rotateY: '-30deg' }      // rotación en el eje Y
    ]
  },
   backdrop:{
    width:'35%',
    position:'absolute',
    height:1,
    borderRadius:2,
    marginLeft:10,
     shadowColor: '#000',
    shadowOffset: { width: 10, height: 10 },
    shadowOpacity: 20,
    shadowRadius: 6,

    marginTop:110,

    elevation:8,
    
  },
   fulls:{
    width:'30%',
    position:'absolute',
    height:height*0.205,
    marginLeft:105,
    backgroundColor:'#f9f9f9ff',
     transform: [
      { perspective: 1000 },    // profundidad de la cámara
      { rotateX: '0deg' },     // rotación en el eje X
      { rotateY: '81deg' }      // rotación en el eje Y
    ],
   
    
  },
  button: {
    position: 'absolute',
    bottom: 40,
    alignSelf: 'center',
    backgroundColor: '#007AFF',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 25,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
   
  },
  card: {
    width: 280,
    backgroundColor: COLORS.bgCard,
    borderRadius: 18,
    padding: 16,
    flexDirection: 'column',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 24,
    height:580,
    marginHorizontal:10,
    elevation: 10,

  },
  imgContainer: {
    borderRadius: 14,
    overflow: 'hidden',
    backgroundColor:'#f2f2f2ff',
    aspectRatio: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  likes: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: 'rgba(0,0,0,0.6)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    flexDirection: 'row',
    alignItems: 'center',
  },
  navItem:{
    backgroundColor:'#ff565eff',
    width:'90%',
    borderRadius:5,
    marginTop:16,
    paddingVertical:9,
  },
  heart: {
    fontSize: 14,
    color: COLORS.textPrimary,
    marginRight: 4,
  },
  likesCount: {
    fontSize: 12,
    color: COLORS.textPrimary,
  },
  countdown: {

    backgroundColor: COLORS.bgSecondary,
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 999,
    position:'absolute',
    bottom:0,
    left:65,
    bottom:5,
    
  },
  countdownText: {
    fontSize: 12,
   
    color: COLORS.textPrimary,
  },
  details: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 16,
  },
  title: {
    fontSize: 16,
    fontFamily:'Rubik-Black',
    color: COLORS.textPrimary,
    maxWidth: 180,
  },
  chain: {
    backgroundColor: '#7BFD8F',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
  chainText: {
    fontSize: 10,
    fontWeight: '600',
      fontFamily:'Rubik-Black',
    color:'#029017',
  },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 16,
  },
  creator: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 28,
    height: 28,
    borderRadius: 14,
    marginRight: 8,
  },
  creatorName: {
    fontSize: 14,
    color: COLORS.textPrimary,
  },
  bid: {
    alignItems: 'flex-end',
  },
  bidLabel: {
    fontSize: 10,
    color: COLORS.textMuted,
  },
  bidValue: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
});

export default HorizontalSlider;

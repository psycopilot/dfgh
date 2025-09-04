import React, { useEffect, useState } from 'react';
import { SafeAreaView, View, Text, ActivityIndicator, Image,FlatList,useWindowDimensions, TouchableOpacity, Dimensions,StyleSheet } from 'react-native';
import { supabase } from './db';
import Colors from "./colors";
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useFonts } from 'expo-font';
const { width, height } = Dimensions.get('window');
const COLORS = {
  bg: '#0b0f17',
  card: '#111827',
  text: '#e6eef7',
  muted: '#a3b3c2',
  border: 'rgba(255,255,255,0.08)',
  row: 'rgba(255,255,255,0.02)',
  rowHover: 'rgba(255,255,255,0.06)', // (no hover en móvil, la usamos para alternar)
  accentA: '#22d3ee',
  accentB: '#a855f7',
  gold: 'rgba(245, 196, 66, 0.85)',
  silver: 'rgba(229, 228, 226, 0.85)',
  bronze: 'rgba(205, 127, 50, 0.85)'
};

const toUnixSeconds = (iso) => {
  if (!iso) return null;
  const d = new Date(iso);
  return isNaN(d) ? null : Math.floor(d.getTime() / 1000);
};

const diffSeconds = (startIso, endIso) => {
  const s = toUnixSeconds(startIso);
  const e = toUnixSeconds(endIso);
  if (s == null || e == null) return null;
  return Math.max(0, e - s);
};

const formatHMS = (total) => {
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  return `${h}h ${m}m ${s}s`;
};
// --- Logger escalable ---
const logRowDurations = (rows) => {
  console.log("holass2s");
  rows?.forEach((row, i) => {
    const secs = diffSeconds(row.date, row['date finished']); // ← clave con espacio
    if (secs == null) {
      console.log(`[${i}] ${row.name ?? '(sin nombre)'}: fechas inválidas`, row);
    } else {
      console.log(`[${i}] ${row.name ?? '(sin nombre)'} tardó ${secs} s (${formatHMS(secs)})`);
    }
  });
};
const DEFAULT_DATA = [
  { id: '1', name: 'Biel Salas1',    country: '🇪🇸', points: 12480, wins: '0h 37m 2s', streak: 9, badge: 'Free' },
  { id: '2', name: 'Biel Salas2',     country: '🇵🇹', points: 11920, wins:'2d 0h 45m 97s', streak: 7, badge: 'Free' },
  { id: '3', name: 'Fet manualment1', country: '🇲🇽', points: 10860, wins: '3d 1s', streak: 5, badge:'Free' },
    { id: '4', name: 'Fet manualment2',     country: '🇦🇷', points: 9740, wins: '3d 2s', streak: 3, badge:'Free' },
  { id: '5', name: 'Fet manualment3',     country: '🇦🇷', points: 9740, wins: '3d 3s', streak: 3, badge:'Free' },
  { id: '6', name: 'Fet manualment4',     country: '🇦🇷', points: 9740, wins: '3d 4s', streak: 3, badge:'Free' },

  { id: '7', name: 'Fet manualment5',     country: '🇦🇷', points: 9740, wins: '3d 5s', streak: 3, badge:'Free' },
  { id: '8', name: 'Fet manualment6',     country: '🇦🇷', points: 9740, wins: '3d 6s', streak: 3, badge:'Free' },

];
const getInitials = (name = '') =>
  name
    .split(' ')
    .map((s) => s[0])
    .filter(Boolean)
    .slice(0, 2)
    .join('')
    .toUpperCase();
export default function HolaScreen() {
  const router = useRouter();
  const [fontsLoaded] = useFonts({
    'Rubik-Bold': require('../Lato,Rubik/Rubik/static/Rubik-Medium.ttf'),
    'Rubik-Black': require('../Lato,Rubik/Rubik/static/Rubik-Italic.ttf'),
    'Rubik-BlackBo': require('../Lato,Rubik/Rubik/static/Rubik-Black.ttf'),
    'Rubik-BlackItalic': require('../Lato,Rubik/Rubik/static/Rubik-BlackItalic.ttf')
  });
  const [filas, setFilas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [errorMsg, setErrorMsg] = useState(null);
  const { width } = useWindowDimensions();
  const compact = width < 380;
  const Chip = ({ label }) => (
    <View style={styles.chip} accessible accessibilityRole="button" accessibilityLabel={label}>
      <Text style={styles.chipText}>{label}</Text>
    </View>
  );

const TableHeader = ({ compact }) => (
  <View style={[styles.row, styles.headRow]}> 
    <Text style={[styles.th, styles.rankCol]}>#</Text>
    <Text style={[styles.th, styles.playerCol]}>User</Text>
    {!compact && <Text style={[styles.th, styles.winsCol]}>Time</Text>}
    <Text style={[styles.th, styles.streakCol]}>Streak</Text>
  </View>
);

const Row = ({ item, index, compact }) => {
  // Fondo especial para top-3
  const topBg = index === 0 ? COLORS.gold : index === 1 ? COLORS.silver : index === 2 ? COLORS.bronze : '#565656ff';
  return (
    <View style={[styles.row, { backgroundColor:COLORS.row }]}> 
      <Text style={[styles.td, styles.rankCol, styles.numeric, {color:topBg}]}> 
        #{index + 1}
      </Text>
      <View style={[styles.td, styles.playerCol, styles.playerWrap]}> 
        <View>
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.badge}>{item.badge}</Text>
        </View>
      </View> 
      {!compact && (
        <Text style={[styles.td, styles.winsCol]}>{item.wins}</Text>
      )}
      {index==7 &&(<LinearGradient
  colors={['transparent',  COLORS.card]}
  style={{ position:'absolute', top:0, left:0, right:0, height:'100%' }}
/>)}
      <View style={[styles.td, styles.streakCol,{justifyContent:'center'}]}> 
        {item.streak > 0 ? 
        <Image style={{width:30, height:30, marginTop:4}} source={require('./rayo.png')}/> : item.streak < 0 ? '🧊 ' : '✨ '} 
        <Text style={{color:'white', height:18, marginTop:7}}>{item.streak}</Text></View>
    </View>
  );
};
const ProgressBar = ({ value = 0.66 }) => (
  <View style={styles.progressWrap}>
    <View style={[styles.progressTrack]}>
      <View style={[styles.progressFill, { width: `${Math.max(0, Math.min(1, value)) * 100}%` }]} />
    </View>

  </View>
);
useEffect(() => {
  let montado = true;
{/* (async () => {
    const { data, error } = await supabase
      .from('tdr')   // 👈 pon aquí tu tabla
      .select('*');
    if (error) {
      console.warn('Error Supabase:', error.message);
      setErrorMsg(error.message);
    }
    if (montado) {
      setFilas(data ?? []);
      setCargando(false);
      console.log("montadooooooooooo")
        logRowDurations(data ?? []);
      // ✅ Aquí chequeas el valor
      if (data && data.length > 0) {
        console.log('Se obtuvo al menos un valor:', data);
      }
      // ✅ Ejemplo: log cuando "name" sea igual a "Juan"
      if (data?.some(fila => fila.name === 'Juan')) {
        console.log('Encontrado Juan:', data);
      }
    }
  })();
*/}
  return () => { montado = false; };
}, []);


  

  return (
    <SafeAreaView style={styles.container}>
   
   
      <View style={styles.card}>
   
        <View style={styles.header}>
          <Text style={styles.title}>Leaderboard</Text>
          <View style={styles.controls}>
          </View>
        </View>

        {/* Lista con cabecera de columnas sticky */}
        <FlatList
          data={DEFAULT_DATA}
          keyExtractor={(item) => item.id}
          ListHeaderComponent={<TableHeader compact={compact} />}
          stickyHeaderIndices={[0]}
          renderItem={({ item, index }) => (
            <Row item={item} index={index} compact={compact} />
          )}
          ItemSeparatorComponent={() => <View style={styles.sep} />}
          ListFooterComponent={<TouchableOpacity  onPress={()=>{router.push('./books')}} style={styles.sendToTheBack}><Text style={styles.sendToTheBackText}>Go Back</Text></TouchableOpacity>}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1,  alignContent:'center', backgroundColor: Colors.FonsDark0,flexDirection:'column',justifyContent:'center'},
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  row: { paddingVertical: 12, borderBottomWidth: StyleSheet.hairlineWidth, borderColor: '#ddd' },
  text: { fontSize: 12 },
  sendToTheBack:{
    backgroundColor:'#ff565eff',
    paddingVertical:12,
    width:width*0.9,
    left:width*0.05,
    borderRadius:10,
    marginTop:30,
    height:60,
    flexDirection:'column',
    alignContent:'center',
  justifyContent:'center',
  },
  sendToTheBackText:{
    width:width*0.9,
    fontFamily:'Rubik-Black',
    fontSize:20,
    color:'white',
   
    letterSpacing:-1.3,
    textAlign:'center'
  },
  safe: {
    flex: 1,
    backgroundColor: COLORS.bg,
    padding: 8,
    width:width,
  },
  card: {
    backgroundColor: COLORS.card,

    borderWidth: 1,
    width:width,
    borderColor: COLORS.border,
    overflow: 'hidden',
    height:height,
    // Sombra sutil
    shadowColor: '#000',
    shadowOpacity: 0.4,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 10 },
    elevation: 8
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  title: {
    color: COLORS.text,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.3
  },
  controls: { flexDirection: 'row', gap: 8 },
  chip: {
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
    backgroundColor: '#0e1525'
  },
  chipText: { color: COLORS.muted, fontSize: 8, fontWeight: '600' },

  listContent: { paddingBottom: 16 },
  headRow: {
    backgroundColor: 'rgba(255,255,255,0.03)'
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  sep: {
    height: 1,
    backgroundColor: COLORS.border
  },
  th: {
    color: COLORS.muted,
    fontSize: 9,
    textTransform: 'uppercase',
    letterSpacing: 1.2,
    paddingVertical: 10,
    paddingHorizontal: 10
  },
  td: {
    color: COLORS.text,
    fontSize: 14,
    flexDirection:'row',
    paddingVertical: 12,
    paddingHorizontal: 8
  },
  numeric: {
    fontFamily:'Rubik-BlackItalic'
  },
  // Columnas
  rankCol: { width: 44, height:44, textAlign:'center'},
  playerCol: { flex: 1.4 },
  countryCol: { width: 56, textAlign: 'left' },
  pointsCol: { flex: 1, textAlign: 'left' },
  winsCol: { width: 100, textAlign: 'left' },
  streakCol: { width: 80, textAlign: 'left' },

  playerWrap: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0f172a',
    marginRight: 8
  },
  avatarText: { color: '#e5e7eb', fontWeight: '700' },
  name: { color: COLORS.text, fontWeight: '600', letterSpacing: -0.2, fontFamily:'Rubik-Bold'},
  badge: { color: COLORS.muted, fontSize: 12, letterSpacing: -0.2, fontFamily:'Rubik-Bold' },
 
  progressWrap: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: COLORS.border
  },
  progressTrack: {
    height: 8,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: '#0e1525',
    overflow: 'hidden'
  },
  progressFill: {
    height: '100%',
    backgroundColor: COLORS.accentA
  },
  progressText: {
    marginTop: 8,
    color: COLORS.muted,
    fontSize: 12
  }
});
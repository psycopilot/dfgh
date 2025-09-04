import React, { useCallback, useEffect, useMemo, useState } from "react";
import { SafeAreaView, View, Text, Pressable, TextInput, TouchableOpacity, StyleSheet, ScrollView, Image } from "react-native";
// Requires: npm i @react-native-async-storage/async-storage
import AsyncStorage from "@react-native-async-storage/async-storage";
import Barranav from '../src/main';
import Colors from "./colors";
/**
 * StreakScreen – Pastel Yellow, no gradients
 * - Thunder ⚡ vibe, dark background, pastel yellow accents
 * - Current streak, progress to 30 days, achievements, 14×7 heatmap
 * - Local persistence via AsyncStorage (key: streak-demo)
 */
const isDateKey = (k) => /^\d{4}-\d{2}-\d{2}$/.test(k);
const Horesmitjanit = (d) => {
  const x = new Date(d);
  //Posa les hores a 0,
  x.setUTCHours(0, 0, 0, 0);
  //Retorna la data en format YYYY-MM-DD (UTC)
  return x.toISOString().slice(0, 10); // YYYY-MM-DD (UTC)
};
const diffDaysKeys = (aKey, bKey) => Math.round((fromKeyUTC(bKey) - fromKeyUTC(aKey)) / (24*3600*1000));

const addDaysUTC = (d, n) => {
  const x = new Date(d);
  x.setUTCDate(x.getUTCDate() + n);
  return x;
};
const fromKeyUTC = (key) => { const d = new Date(key + "T00:00:00.000Z"); d.setUTCHours(0,0,0,0); return d; };

const DonamUltimaData = (obj) => {
  const keys = Object.keys(obj || {}).filter(isDateKey).sort();
  return keys.length ? keys[keys.length - 1] : null;
};
export default function StreakScreen(){
    const [data, setData] = useState({});
  const [ready, setReady] = useState(false);
const [customKey, setCustomKey] = useState("");
  const [customVal, setCustomVal] = useState("");
  const todayKey = useCallback((d = new Date()) => {
    const y = d.getUTCFullYear();
    const m = d.getUTCMonth();
    const day = d.getUTCDate();
    return new Date(Date.UTC(y, m, day)).toISOString().slice(0,10); // YYYY-MM-DD
  }, []);
  const latest = useMemo(() => DonamUltimaData(data || {}), [data]);
  const tKey = todayKey();
  const gapToToday = useMemo(() => (latest ? diffDaysKeys(latest, tKey) : null), [latest, tKey]);


const persist = async (next) => {
  setData(next);
  console.log("persist -> next:", data); // ahora loguea el objeto correcto
  try { await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify({ seeded: true, data: next })); }catch{}
};
  /** Avanzar 1 día (inserta el día siguiente a la última clave con +1 del valor anterior) */
  const addOneDay = useCallback(() => { 
    console.log("addOneDay, ultima key, today key", DonamUltimaData(data || {}), tKey);
    console.log("data", data);
    //Guarda la ultima data i si no hi ha, posa la data d'ahir
    let baseKey = DonamUltimaData(data || {}) || Horesmitjanit(addDaysUTC(new Date(), -1)); // si no hay, “ayer”
    const nextDay = Horesmitjanit(addDaysUTC(fromKeyUTC(baseKey), 1));
    
    const prevVal = DonamUltimaData(data || {}) || 0;
    console.log("😍prevVal 1", prevVal);
    //Afegeix un dia a la data
    const next = { ...(data || {}), [nextDay]: 1 };
    console.log("next", next);
      //Persist ho actualiza al data perque aparegui per pantalla y ho puja al AsyncStorage
    persist(next);
  }, [data, latest, persist]);

  /** Crear un HUECO de 1 día (borra la clave de ayer si existe para simular que “fallaste” ayer) */
  const makeOneDayGap = useCallback(() => {
    const yesterday = Horesmitjanit(addDaysUTC(new Date(), -1));
    if (!(data && data[yesterday])) {
      Alert.alert("Debug", "No hay dato en ‘ayer’ para borrar. Aun así se mantiene el estado.");
      return;
    }
    const next = { ...(data || {}) };
    delete next[yesterday];
      //Persist ho actualiza al data perque aparegui per pantalla y ho puja al AsyncStorage
    persist(next);
  }, [data, persist]);

  /** Rellenar automáticamente si la última fecha está a >1 día de hoy (tu lógica de ‘seed gap’) */
  const fillMissingDays = useCallback(() => {
    if (!latest) {
      const seeded = seedData();
        //Persist ho actualiza al data perque aparegui per pantalla y ho puja al AsyncStorage
      persist(seeded);
      return;
    }
    const daysMissing = diffDaysKeys(latest, tKey);
    if (daysMissing <= 1) {
      Alert.alert("Debug", "No hay hueco que rellenar (<=1 día).");
      return;
    }
    let curr = fromKeyUTC(latest);
    let nextObj = { ...(data || {}) };
    let prevVal = nextObj[latest] || 0;
    for (let i = 1; i <= daysMissing; i++) {
      const key = Horesmitjanit(addDaysUTC(curr, i));
      prevVal = Math.max(1, prevVal + 1); // sube racha
      nextObj[key] = prevVal;
    }
    //Persist ho actualiza al data perque aparegui per pantalla y ho puja al AsyncStorage
    persist(nextObj);
  }, [data, latest, tKey, persist]);

  /** Setear un par clave/valor arbitrario para pruebas (YYYY-MM-DD, valor entero) */
  const setCustomPair = useCallback(() => {
    if (!isDateKey(customKey)) {
      Alert.alert("Formato inválido", "Usa YYYY-MM-DD");
      return;
    }
    const v = parseInt(customVal, 10);
    if (Number.isNaN(v)) {
      Alert.alert("Valor inválido", "Introduce un número entero.");
      return;
    }
    const next = { ...(data || {}), [customKey]: v };
      //Persist ho actualiza al data perque aparegui per pantalla y ho puja al AsyncStorage
    persist(next);
  }, [customKey, customVal, data, persist]);

  /** Reset total: limpia storage y vuelve a seedData */
  const hardReset = useCallback(async () => {
    console.log("holi");
    await AsyncStorage.removeItem(STORAGE_KEY);

    const seeded = seedData();
    setData(seeded);
    console.log("Hard reset done, seeded data:", seeded);
  }, [setData]);

  /** Volcar estado útil a consola */
  const logState = useCallback(async () => {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    const daysAdded = await AsyncStorage.getItem(DAYS_ADDED_KEY);
    const dateKeys = Object.keys(data || {}).filter(isDateKey).sort();
    console.log("=== DEBUG STATE ===");
    console.log("todayKey:", tKey);
    console.log("latestKey:", latest);
    console.log("gapToToday:", gapToToday);
    console.log("keys(count):", dateKeys.length, dateKeys.slice(-5)); // últimas 5
    console.log("data sample last 3:", dateKeys.slice(-3).map(k => [k, data[k]]));
    console.log("AsyncStorage[STORAGE_KEY]:", raw);
    console.log("AsyncStorage[DAYS_ADDED_KEY]:", daysAdded);
  }, [data, latest, gapToToday, tKey]);


  

  

  // --- helpers ---


  const STORAGE_KEY = "streak-demo";

  const load = useCallback(async () => {
    try{
      const raw = await AsyncStorage.getItem(STORAGE_KEY);
      if(raw){
        const parsed = JSON.parse(raw);
        //Torna raw un json y ho guarada a data
        const data = raw ? JSON.parse(raw) : {};
        // Guarda la data però només dia, mes, any
        const todayKey = Horesmitjanit(new Date());
        //IsDateKey comprova si és una data amb el format YYYY-MM-DD
        const dateKeys = Object.keys(data).filter(isDateKey).sort(); // ISO ordena cronológicamente
        //length mira si te valors y llavors es guarda la última data
        const latestKey = dateKeys.length ? dateKeys[dateKeys.length - 1] : null;
        if (!latestKey) {
          // Si no hi ha dates, en crea una
          data[todayKey] = defaultValue;
          added = 1;
        } 
        // Si avui és la data més recen, 
        else if (latestKey < todayKey) {
          //pero hi ha una diferencia de més d'un dia entre avui i la última data
          if(todayKey-latestKey > 1){
              const seeded = seedData();
              setData(seeded);
          }
          // si només hi ha un dia de diferencia, llavors posa el valor a data
          else{
              data[todayKey] = data[latestKey] + 1;
          }
          if (added > 0) {
            await AsyncStorage.setItem(Storage, JSON.stringify(data));
            const prev = parseInt((await AsyncStorage.getItem(daysAddedKey)) || '0', 10) || 0;
            await AsyncStorage.setItem(daysAddedKey, String(prev + added));
          }
          if(parsed?.data && typeof parsed.data === 'object'){
            setData(parsed.data);
            setReady(true);
            return;
          }
        }
      // seed if empty
      const seeded = seedData();
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify({ seeded: true, data: seeded }));
      setData(seeded);
      setReady(true);
    }}catch(err){
      console.warn("load error", err);
      const seeded = seedData();
      setData(seeded); setReady(true);
    }
  }, []);

  useEffect(() => { load(); }, [load]);
  //Persist ho actualiza al data perque aparegui per pantalla y ho puja al AsyncStorage

  // --- seed timeline (last 98 days) ---
  //Crea dades inventades sino hi ha informacio a l'async storage
function seedData(){
  const days = 98;
  const start = new Date();
  start.setUTCHours(0, 0, 0, 0);

  const obj = {};

  // Genera hoy + 97 días futuros
  for (let i = 0; i < days; i++) {
    const d = new Date(start);
    d.setUTCDate(start.getUTCDate() + i);
    const key = d.toISOString().slice(0, 10); // "YYYY-MM-DD"
    obj[key] = 0; // valor por defecto
  }

  // Hoy con nivel 4
  obj[start.toISOString().slice(0, 10)] = 4;
  return obj;
  }
  // //Calcul del número de dies
  const streak = useMemo(() => {
    let count = 0;
    //end es el dia d'avui a les 00:00
     const end = new Date();
      end.setUTCHours(0,0,0,0);
    for(let i=0;i<365;i++){
      const d = new Date(end); d.setUTCDate(end.getUTCDate()-i);
      const key = d.toISOString().slice(0,10);
      const v = data[key] || 0;
      if(v>0) count++; else break;
    }
    return count;
  }, [data]);
   //Això és l'etiqueta d'adalt a la dreta
  const tag = useMemo(() => {
    if(streak>=30) return "Master";
    if(streak>=14) return "Storm Runner";
    if(streak>=7) return "Sunny Week";
    if(streak>=1) return "Beginner";
    return "Beginner";
  }, [streak]);
  
  const progressPct = useMemo(() => Math.round(Math.min(30, streak)/30 * 100), [streak]);

  //Això s'activa quan prem el boto de go to leaderboard
  const completeToday = useCallback(() => {
    const key = todayKey();
    const next = { ...data, [key]: Math.max(1, data[key] || 0) };
      //Persist ho actualiza al data perque aparegui per pantalla y ho puja al AsyncStorage
    persist(next);
  }, [data, persist, todayKey]);
  //Crea altres valors inventats per a data
  const reset = useCallback(async () => {
    await AsyncStorage.removeItem(STORAGE_KEY);
    const seeded = seedData();
    setData(seeded);
  }, []);

  // --- heatmap cells ---
const heatmapCells = useMemo(() => {
  const COLS = 7, ROWS = 14;
  const start = new Date(); 
  start.setUTCHours(0,0,0,0); // hoy como día inicial

  const cells = [];
  for (let c = 0; c < COLS; c++) {
    for (let r = 0; r < ROWS; r++) {
      const d = new Date(start);
      d.setUTCDate(start.getUTCDate() + (ROWS * c + r)); // hacia adelante
      const key = d.toISOString().slice(0, 10);
      const v = data[key] || 0;
      cells.push({
        key,
        level: Math.min(4, v),
        today: key === todayKey()
      });
    }
  }
  return cells;
}, [data, todayKey]);



  return (
    <SafeAreaView style={s.container}>
      <ScrollView contentContainerStyle={s.wrap}>
        {/* Header */}

   
        <View style={s.grid}>
          {/* Left: Current streak */}
          <View style={s.card}>
            <View style={s.rowBetween}>
              <Text style={s.h1}>Current streak</Text>
              <View style={s.tag}><Text style={s.tagText}>{`Day ${streak} · ${tag}`}</Text></View>
            </View>
            

            <View style={s.streakHero}>
              <Text style={s.streakNumber}>{streak}</Text>
              <View style={{position:'absolute',top:68,left:-25,fontSize:50,zIndex:30}}><Image source={require("./rayo.png")} style={{width:60,height:60, marginTop:10}}/></View>
              <View style={{gap:10}}>
                <Text style={s.muted}>days in a row</Text>
         
                <View style={s.cta}>
                  <Pressable onPress={completeToday} style={({pressed})=>[s.btn, pressed && s.btnPressed]}>
                    <Text style={s.btnText}>Go to leaderboard</Text>
                  </Pressable>
                 
                </View>
              </View>
            </View>
  
            {/* Progress */}
            <View style={s.progress}>
              <View style={s.barOuter}>
                <View style={[s.barFill, { width: `${progressPct}%` }]} />
              </View>
              
            </View>
          </View>

          {/* Right: Achievements */}
      
        </View>

        {/* Heatmap */}
        <View style={[s.card, {marginTop:18, paddingBottom:150}]}> 
          <View style={s.rowBetween}>
            <Text style={s.h2}>Last 14 × 7 days</Text>
           
          </View>

          <View style={s.heatmapWrap}>
            {heatmapCells.map((c, idx) => (
              <View key={`${c.key}-${idx}`} style={[s.cell,
                c.level>=1 && { backgroundColor:'rgba(253,230,138,.25)' },
                c.level>=2 && { backgroundColor:'rgba(253,230,138,.45)' },
                c.level>=3 && { backgroundColor:'rgba(251,191,36,.55)' },
                c.level>=4 && { backgroundColor:'rgba(245,158,11,.70)' },
                c.today && s.today
              ]}
              accessibilityLabel={`${c.key} · ${c.level>0?`Activity ${c.level}`:'No activity'}`}
              />
            ))}
          </View>
      <View style={{height:400, width:'90%',marginLeft:'5%', borderRadius:20, marginTop:20,}}>
         <Image source={require('./garden.png')} style={{width:'80%',marginLeft:'10%', height:'65%', marginBottom:5, marginTop:20}}/>
         <Text style={{textAlign:'center', fontFamily:'Rubik-BlackBo',color:'#ead2a4',width:'100%', fontSize:30,}}>LEVEL 0</Text>
         <Text style={{textAlign:'center', fontFamily:'Rubik-Black', letterSpacing:-1.1, color:'white', width:'90%',marginLeft:'5%', fontSize:20}}>The garden will improve as long you keep learning every day</Text>
      </View>
        </View>
      </ScrollView>
      <Barranav />
    </SafeAreaView>
  );
}

function Achievement({ emoji, title, subtitle }){  return (
    <View style={s.ach}>
      <View style={s.badge}><Text style={s.badgeText}>{emoji}</Text></View>
      <View style={{flex:1}}>
        <Text style={s.achTitle}>{title}</Text>
        <Text style={s.achSub}>{subtitle}</Text>
      </View>
    </View>
  );
}
function DebugBtn({ label, onPress, small }) {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.7} style={[styles.btn, small && styles.btnSmall]}>
      <Text style={styles.btnText}>{label}</Text>
    </TouchableOpacity>
  );
}
// --- styles ---
const COLORS = {
  bg: '#0b0f17',
 
  text: '#eef3f8',
  muted: '#b6c2d0',
  y100: '#fede67',
  y200: '#fede67',
  y300: '#fede67',
  y400: '#fede67',
  y500: '#fede67',
  border: 'rgba(255,255,255,0.08)'
};

const styles = StyleSheet.create({
  wrapper: { gap: 12, padding: 12, backgroundColor: "#0b0f17", borderRadius: 16, borderWidth: 1, borderColor: "rgba(255,255,255,0.08)" },
  title: { color: "#e6eef7", fontSize: 16, fontWeight: "700", marginBottom: 4 },
  row: { flexDirection: "row", gap: 8, flexWrap: "wrap" },
  btn: { backgroundColor: "#1f2937", paddingVertical: 10, paddingHorizontal: 12, borderRadius: 12, borderWidth: 1, borderColor: "rgba(255,255,255,0.08)" },
  btnSmall: { paddingVertical: 8, paddingHorizontal: 10 },
  btnText: { color: "#e6eef7", fontSize: 13, fontWeight: "600" },
  customBox: { gap: 8, marginTop: 4 },
  label: { color: "#a3b3c2", fontSize: 12 },
  customRow: { flexDirection: "row", gap: 8, alignItems: "center" },
  input: { flex: 1, backgroundColor: "#111827", color: "#e6eef7", paddingHorizontal: 10, paddingVertical: 8, borderRadius: 10, borderWidth: 1, borderColor: "rgba(255,255,255,0.08)" },
  meta: { gap: 2, marginTop: 6 },
  metaText: { color: "#a3b3c2", fontSize: 12 }
});

const s = StyleSheet.create({
  container: { flex:1, backgroundColor: COLORS.bg },
  wrap: { },
  header: {flexDirection:'row', alignItems:'center', marginBottom: 16 },
  logo: { width:36, height:36, borderRadius:16, backgroundColor: COLORS.y200, alignItems:'center', justifyContent:'center', marginRight: 12, shadowColor:'#000', shadowOpacity:0.35, shadowRadius:12, shadowOffset:{width:0,height:6}, elevation:6 },
  logoGlyph: { fontSize: 16, color: '#6b4000' },
  h1: { fontSize: 20, color: COLORS.text, fontWeight:'700', letterSpacing: 0.3 },
  muted: { color: COLORS.muted },

  grid: { flexDirection:'row', gap:18,  },
  card: {width:380, padding: 16, marginLeft:0, marginTop:20,shadowColor:'#000', shadowOpacity:0.35, shadowRadius:12, shadowOffset:{width:0,height:6}, elevation:4 },
  rowBetween: { flexDirection:'row', marginLeft:8,alignItems:'center', justifyContent:'space-between', marginBottom: 10 },

  h2: { fontSize: 16, color: '#fefce8', fontWeight:'700' },
  tag: { backgroundColor: COLORS.y200, borderColor: COLORS.y300, borderWidth:1, borderRadius: 999, paddingHorizontal:10, paddingVertical:6 },
  tagText: { color: '#000', fontSize: 11, fontWeight:'600' },

  streakHero: { flexDirection:'row', alignItems:'center', marginLeft:8,columnGap: 16, marginTop: 4 },
  streakNumber: { fontSize: 64, fontWeight:'800', letterSpacing: 1, color: COLORS.y300 },

  cta: { flexDirection:'row', columnGap: 10, marginTop: 2 },
  btn: { backgroundColor: COLORS.y300, paddingHorizontal: 14, paddingVertical: 10, borderRadius: 12 },
  btnText: { color: '#4d2a00', fontWeight:'700' },
  btnPressed: { opacity: 0.9, transform:[{translateY: 1}] },
  btnAlt: { backgroundColor: 'rgba(255,255,255,.08)', borderWidth:1, borderColor: COLORS.border, paddingHorizontal: 14, paddingVertical: 10, borderRadius: 12 },
  btnAltText: { color: COLORS.text, fontWeight:'700' },
  btnAltPressed: { opacity: 0.85, transform:[{translateY: 1}] },

  progress: { marginTop: 12 },
  barOuter: { height: 14, backgroundColor: 'rgba(255,255,255,.06)', borderColor: COLORS.border, borderWidth:1, borderRadius: 999, padding: 2, overflow:'hidden' },
  barFill: { height: '100%', backgroundColor: COLORS.y400, borderRadius: 999 },
  progressSmall: { color: COLORS.muted, marginTop: 6 },

  achList: { flexDirection:'row', flexWrap:'wrap', rowGap: 12, columnGap: 12 },
  ach: { flexDirection:'row', alignItems:'flex-start', backgroundColor: COLORS.y200, borderColor: COLORS.y300, borderWidth:1, borderRadius: 16, padding: 12, width: '48%' },
  badge: { width: 40, height: 40, borderRadius: 12, backgroundColor: COLORS.y300, alignItems:'center', justifyContent:'center', marginRight: 10 },
  badgeText: { fontSize: 18, color: '#6b4000' },
  achTitle: { color: '#fffceb', fontWeight:'700', marginBottom: 2 },
  achSub: { color: COLORS.muted, fontSize: 13 },

  legendRow: { flexDirection:'row', alignItems:'center', columnGap: 10 },
  legendText: { color: COLORS.muted, fontSize: 12 },
  legendDot: { width: 16, height: 16, borderRadius: 5, borderColor: 'rgba(255,255,255,.06)', borderWidth: 1 },

  heatmapWrap: { marginTop: 10, flexDirection:'row', flexWrap:'wrap', marginLeft:50, width: (18+8)*10 - 8 }, // 14 columns of 18px with 8px gap
  cell: { width: 28, height: 28, borderRadius: 6, borderColor: 'rgba(255,255,255,.06)', borderWidth: 1, backgroundColor: 'rgba(255,255,255,.04)', marginRight: 8, marginBottom: 8 },
  today: { borderColor: 'rgba(255,255,255,.85)', borderWidth: 2 },

  // Responsive tweaks

});

import Main from '../../../src/main';
import React, { useRef } from "react";
import AntDesign from '@expo/vector-icons/AntDesign';
import { View, Text, StyleSheet,ScrollView, TouchableOpacity,Dimensions, Animated} from "react-native";
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { useRouter} from 'expo-router';
import { useFonts } from 'expo-font';
import LanguageLearnerApp from '../../../src/camino';
import { dolentatop } from '../../pantallacarga';
import { LinearGradient } from "expo-linear-gradient";

const { width, height } = Dimensions.get('window');
  const direccions = ['/about', '/AItalk/chat', '/orange','/holis','e'];
let deporte = true;
let lila = ['#cb9fff',"#fede67","#94d9fb","#fd9a63"];
export const lessons1a1 = [
    {id:1,
    number: '1',
    exercicis:[
      {
        "teoria": true,
        "title": "What is a SIEM?",
        "content":<>  A SIEM (Security Information and Event Management) is a system that <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[0]},]}>collects, analyzes, and correlates</Text> data from different sources (like firewalls, servers, and applications) to detect suspicious activity and security threats in real time. </>,
        "image":require("./images/splunk.png"),
      },

      
      {
        "teoria": true,
        "resposta": 1,
        "title": "What is the European Union law that regulates data protection?",
        "content": ["PIPEDA", "GDPR", "CPRA"]
      },
      {
        "teoria": true,
        "resposta": 1,
        "title": "What is the European Union law that regulates data protection?",
        "content": ["PIPEDA", "GDPR", "CPRA"]
      },
      {
        "teoria": true,
        "resposta": 1,
        "title": "What is the European Union law that regulates data protection?",
        "content": ["PIPEDA", "GDPR", "CPRA"]
      },
      {
        "teoria": true,
        "resposta": 1,
        "title": "What is the European Union law that regulates data protection?",
        "content": ["PIPEDA", "GDPR", "CPRA"]
      },
       {
        "teoria": true,
        "resposta": 1,
        "title": "Quin és la llei de la unió europea que legisla sobre protecció de dadeWhat is the European Union law that regulates data protection?",
        "content": ["PIPEDA", "GDPR", "CPRA"]
      },
      
       
   ] },
    { id: 2, number: '2', exercicis:[ {
      "teoria": true,
      "title": "INTRODUCCIÓN A LA RELACIÓN ENTRE ALIMENTACIÓN Y CEREBRO",
      "content": <>La <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[0]},]}>alimentación</Text> influye directamente en el <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[0]},]}>cerebro</Text> y en cómo nos sentimos. Los alimentos que consumimos pueden afectar la <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[0]},]}>química cerebral</Text>, impactando nuestras emociones y cognición."</>,
    },
    {
      "teoria": true,
      "title": "LA BIOQUÍMICA CEREBRAL",
      "content": <>El <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[1]},]}>cerebro</Text> es un órgano complejo que depende de neurotransmisores como la <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[1]},]}>serotonina</Text>, la <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[1]},]}>dopamina</Text> y la <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[1]},]}>norepinefrina</Text>, los cuales son afectados por nuestra dieta.</>,
    },
    {
      "teoria": true,
      "title": "NUTRIENTES Y NEUROTRANSMISORES",
      "content": <>Ciertos <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[2]},]}>nutrientes</Text> son precursores clave para la producción de <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[2]},]}>neurotransmisores</Text>. Por ejemplo, el <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[2]},]}>triptofano</Text> es necesario para producir serotonina, mientras que la <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[2]},]}>tirosina</Text> es esencial para la dopamina.</>,
    },
    {
      "teoria": true,
      "title": "ALIMENTOS QUE MEJORAN EL ESTADO DE ÁNIMO",
      "content": <>Consumir alimentos ricos en <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[3]},]}>omega-3</Text>, <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[3]},]}>vitaminas del grupo B</Text>, y <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[3]},]}>antioxidantes</Text> puede ayudar a mejorar el <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[3]},]}>estado de ánimo</Text> y proteger el cerebro contra el daño oxidativo.</>,
    },
    {
      "teoria": true,
      "title": "ALIMENTOS QUE AFECTAN NEGATIVAMENTE EL CEREBRO",
      "content": <>El consumo excesivo de <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[0]},]}>azúcares</Text> refinados y <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[0]},]}>grasas trans</Text> puede tener un impacto negativo en la <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[0]},]}>función cognitiva</Text> y aumentar el riesgo de trastornos mentales."</>,
    },
    {
      "teoria": true,
      "title": "MICROBIOTA INTESTINAL Y SU CONEXIÓN CON EL CEREBRO",
      "content":<>El <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[1]},]}>intestino</Text> y el <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[1]},]}>cerebro</Text> están conectados a través del eje intestino-cerebro. Una microbiota intestinal saludable puede influir positivamente en el <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[1]},]}>bienestar mental</Text>.</>,
    },
    {
      "teoria": true,
      "title": "IMPORTANCIA DEL AGUA PARA EL CEREBRO",
      "content": <>La <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[2]},]}>hidratación</Text> adecuada es crucial para el <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[2]},]}>funcionamiento cerebral</Text>. Incluso una leve deshidratación puede afectar la concentración y el estado de ánimo.</>,
    },
    {
      "teoria": true,
      "title": "DIETA MEDITERRÁNEA Y FUNCIÓN COGNITIVA",
      "content": <>La <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[3]},]}>dieta mediterránea</Text>, rica en frutas, verduras, y grasas saludables, ha demostrado ser beneficiosa para la <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[3]},]}>salud cerebral</Text> y la <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[3]},]}>prevención</Text> de enfermedades neurodegenerativas.</>,
    },
    {
      "teoria": true,
      "title": "IMPACTO DEL ESTRÉS EN LA ALIMENTACIÓN",
      "content": <>El <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[0]},]}>estrés</Text> puede alterar los <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[0]},]}>hábitos alimenticios</Text> y afectar negativamente la <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[0]},]}>bioquímica cerebral</Text>. Aprender a manejar el estrés es esencial para mantener una <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[0]},]}>dieta saludable</Text>.</>,
    },
    {
      "teoria": true,
      "title": "CONCLUSIÓN: ALIMENTACIÓN Y CEREBRO",
      "content":<>Mantener una <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[1]},]}>alimentación equilibrada</Text> y rica en <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[1]},]}>nutrientes</Text> es clave para el <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[1]},]}>bienestar mental</Text>. La conexión entre lo que comemos y cómo nos sentimos es innegable.</>,
    },
    
]},
    { id: 3, number: '3', exercicis:[{
      "teoria": true,
      "title": "INTRODUCCIÓN A LA INFLUENCIA DE LA DIETA EN EL ESTADO DE ÁNIMO",
      "content": <>
        La <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[0]},]}>dieta</Text> puede tener un impacto significativo en el <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[0]},]}>estado de ánimo</Text>. Los estudios muestran que ciertos <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[0]},]}>alimentos</Text> pueden afectar positivamente o negativamente nuestras <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[0]},]}>emociones</Text> y <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[0]},]}>sentimientos</Text>.
      </>
    },
    {
      "teoria": true,
      "title": "ALIMENTOS QUE MEJORAN EL ESTADO DE ÁNIMO",
      "content": <>
        Los <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[1]},]}>alimentos ricos en omega-3</Text>, como el <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[1]},]}>salmón</Text> y las <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[1]},]}>nueces</Text>, se han asociado con una mejoría en el <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[1]},]}>estado de ánimo</Text> y la <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[1]},]}>reducción de la depresión</Text>.
      </>
    },
    {
      "teoria": true,
      "title": "EFECTO DE LOS HIDRATOS DE CARBONO EN EL ESTADO DE ÁNIMO",
      "content": <>
        Los <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[0]},]}>carbohidratos</Text> afectan la <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[0]},]}>serotonina</Text>, un neurotransmisor que regula el <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[0]},]}>estado de ánimo</Text>. Los alimentos con <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[0]},]}>carbohidratos complejos</Text>, como los <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[0]},]}>granos enteros</Text>, pueden ayudar a mantener un estado de ánimo estable.
      </>
    },
    {
      "teoria": true,
      "title": "IMPACTO DE LAS GRASAS TRANS Y AZÚCARES REFINADOS",
      "content": <>
        El consumo excesivo de <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[1]},]}>grasas trans</Text> y <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[1]},]}>azúcares refinados</Text> puede llevar a fluctuaciones en el <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[1]},]}>estado de ánimo</Text> y aumentar el riesgo de <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[1]},]}>ansiedad</Text> y <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[1]},]}>depresión</Text>.
      </>
    },
    {
      "teoria": true,
      "title": "EFECTO DE LAS VITAMINAS Y MINERALES EN EL ESTADO DE ÁNIMO",
      "content": <>
        Vitaminas como la <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[0]},]}>B12</Text> y minerales como el <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[0]},]}>magnesio</Text> son esenciales para el <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[0]},]}>equilibrio emocional</Text>. Deficiencias en estos nutrientes pueden estar relacionadas con síntomas de <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[0]},]}>depresión</Text> y <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[0]},]}>ansiedad</Text>.
      </>
    },
    {
      "teoria": true,
      "title": "ALIMENTOS FERMENTADOS Y BIENESTAR EMOCIONAL",
      "content": <>
        Los <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[1]},]}>alimentos fermentados</Text>, como el <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[1]},]}>yogur</Text> y el <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[1]},]}>kimchi</Text>, pueden mejorar el <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[1]},]}>bienestar emocional</Text> al apoyar una microbiota intestinal saludable.
      </>
    },
    {
      "teoria": true,
      "title": "ESTUDIOS SOBRE ALIMENTOS Y ESTADO DE ÁNIMO",
      "content": <>
        Diversos <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[0]},]}>estudios</Text> han demostrado que una dieta rica en <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[0]},]}>frutas</Text>, <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[0]},]}>verduras</Text> y <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[0]},]}>grasas saludables</Text> puede mejorar significativamente el <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[0]},]}>estado de ánimo</Text> y reducir los síntomas de <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[0]},]}>depresión</Text>.
      </>
    },
    {
      "teoria": true,
      "title": "EJEMPLOS DE DIETAS QUE MEJORAN EL ESTADO DE ÁNIMO",
      "content": <>
        Dietas como la <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[1]},]}>dieta mediterránea</Text> y la <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[1]},]}>dieta DASH</Text> han sido asociadas con mejoras en el <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[1]},]}>estado de ánimo</Text> y una menor incidencia de trastornos del <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[1]},]}>estado emocional</Text>.
      </>
    },
    {
      "teoria": true,
      "title": "IMPORTANCIA DE LA VARIEDAD EN LA DIETA",
      "content": <>
        Mantener una <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[0]},]}>dieta variada</Text> que incluya una amplia gama de <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[0]},]}>nutrientes</Text> es esencial para apoyar un <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[0]},]}>estado de ánimo</Text> saludable y un bienestar general.
      </>
    }
    ] },
    { id: 4, number: '4', 
      exercicis:[{
      "teoria": true,
      "title": "INTRODUCCIÓN AL EJE INTESTINO-CEREBRO",
      "content": <>
        El <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[0]},]}>eje intestino-cerebro</Text> es una <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[0]},]}>red de comunicación</Text> entre el intestino y el cerebro, crucial para la <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[0]},]}>regulación emocional</Text>.
      </>
    },
    {
      "teoria": true,
      "title": "MICROBIOTA INTESTINAL Y SU IMPACTO EN EL CEREBRO",
      "content": <>
        La <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[1]},]}>microbiota intestinal</Text> influye en la <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[1]},]}>producción de neurotransmisores</Text> y en la respuesta inflamatoria, afectando el <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[1]},]}>estado de ánimo</Text>.
      </>
    },
    {
      "teoria": true,
      "title": "ALIMENTOS QUE APOYAN UNA MICROBIOTA SALUDABLE",
      "content": <>
        Alimentos como el <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[2]},]}>yogur</Text> y el <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[2]},]}>kefir</Text> promueven una microbiota equilibrada y un <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[2]},]}>sistema nervioso saludable</Text>.
      </>
    },
    {
      "teoria": true,
      "title": "EFECTOS DEL ESTRÉS EN EL EJE INTESTINO-CEREBRO",
      "content": <>
        El <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[3]},]}>estrés</Text> puede alterar la <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[3]},]}>microbiota intestinal</Text>, afectando el <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[3]},]}>estado de ánimo</Text> y contribuyendo a problemas como la ansiedad.
      </>
    },
    {
      "teoria": true,
      "title": "EVIDENCIA CIENTÍFICA SOBRE EL EJE INTESTINO-CEREBRO",
      "content": <>
        Investigaciones han mostrado que una <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[0]},]}>dieta rica en probióticos</Text> puede mejorar el <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[0]},]}>bienestar emocional</Text> al promover un equilibrio saludable en la microbiota intestinal.
      </>
    },
    {
      "teoria": true,
      "title": "INFLAMACIÓN Y SU RELACIÓN CON EL EJE INTESTINO-CEREBRO",
      "content": <>
        La <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[1]},]}>inflamación crónica</Text> en el <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[1]},]}>intestino</Text> puede afectar el <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[1]},]}>cerebro</Text> y contribuir a trastornos como la <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[1]},]}>depresión</Text>.
      </>
    },
    {
      "teoria": true,
      "title": "DIETAS ANTI-INFLAMATORIAS Y SU IMPACTO",
      "content": <>
        Dietas <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[2]},]}>anti-inflamatorias</Text>, que incluyen alimentos como el <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[2]},]}>salmon</Text>, pueden reducir la <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[2]},]}>inflamación</Text> y apoyar la salud del eje intestino-cerebro.
      </>
    },
    {
      "teoria": true,
      "title": "EJEMPLOS DE INTERVENCIONES DIETÉTICAS",
      "content": <>
        Cambios dietéticos, como aumentar el consumo de <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[3]},]}>fibra</Text> y <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[3]},]}>probióticos</Text>, pueden mejorar la función intestinal y el bienestar mental.
      </>
    },
    {
      "teoria": true,
      "title": "IMPORTANCIA DEL MONITOREO Y AJUSTES DIETÉTICOS",
      "content": <>
        Es crucial <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[0]},]}>monitorear</Text> y <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[0]},]}>ajustar</Text> la dieta según las necesidades individuales para mantener un <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[0]},]}>equilibrio</Text> en el eje intestino-cerebro.
      </>
    }]},
    { id: 5, number: '5', exercicis:[{
      "teoria": true,
      "title": "REFLEXIÓN PERSONAL SOBRE LA NUTRICIÓN Y LA SALUD MENTAL",
      "content": <>
        Reflexionar sobre cómo nuestra <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[0]},]}>alimentación</Text> afecta nuestro <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[0]},]}>bienestar emocional</Text> es crucial. Considera cómo <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[0]},]}>los cambios</Text> en tu dieta podrían <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[0]},]}>mejorar tu salud</Text>.
      </>
    },
    {
      "teoria": true,
      "title": "IDENTIFICACIÓN DE ÁREAS DE MEJORA EN TU DIETA",
      "content": <>
        Revisa tus <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[1]},]}>hábitos alimenticios</Text> actuales y busca áreas donde puedas <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[1]},]}>hacer mejoras</Text>. Considera la inclusión de <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[1]},]}>alimentos nutritivos</Text> y la <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[1]},]}>reducción de alimentos procesados</Text>.
      </>
    },
    {
      "teoria": true,
      "title": "PLANIFICACIÓN DE UNA DIETA EQUILIBRADA",
      "content": <>
        Diseña un <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[2]},]}>plan de comidas</Text> que incluya una variedad de <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[2]},]}>nutrientes</Text> esenciales. Asegúrate de <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[2]},]}>incorporar frutas</Text>, verduras, y <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[2]},]}>proteínas magras</Text>.
      </>
    },
    {
      "teoria": true,
      "title": "IMPORTANCIA DE UN ENFOQUE PERSONALIZADO",
      "content": <>
        Es fundamental que tu <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[3]},]}>plan alimenticio</Text> sea <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[3]},]}>personalizado</Text> para tus <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[3]},]}>necesidades</Text> individuales. Considera tus <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[3]},]}>preferencias</Text> y <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[3]},]}>restricciones</Text> dietéticas.
      </>
    },
    {
      "teoria": true,
      "title": "ESTABLECIMIENTO DE OBJETIVOS REALISTAS",
      "content": <>
        Define <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[0]},]}>objetivos</Text> claros y <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[0]},]}>alcanzables</Text> para implementar cambios en tu <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[0]},]}>alimentación</Text>. Evalúa tus <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[0]},]}>progresos</Text> periódicamente.
      </>
    },
    {
      "teoria": true,
      "title": "MONITOREO Y AJUSTES CONTINUOS",
      "content": <>
        Es importante <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[1]},]}>monitorear</Text> los efectos de los <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[1]},]}>cambios</Text> en tu dieta y hacer <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[1]},]}>ajustes</Text> según sea necesario. Observa cómo afectan a tu <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[1]},]}>estado de ánimo</Text>.
      </>
    },
    {
      "teoria": true,
      "title": "EVALUACIÓN DEL IMPACTO EN LA SALUD MENTAL",
      "content": <>
        Reflexiona sobre el <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[2]},]}>impacto</Text> que los <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[2]},]}>cambios dietéticos</Text> han tenido en tu <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[2]},]}>salud mental</Text>. Ajusta tu <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[2]},]}>enfoque</Text> basado en los resultados.
      </>
    },
    {
      "teoria": true,
      "title": "PLANIFICACIÓN DE LA ACTIVIDAD DE LA SEMANA",
      "content": <>
        Prepara la <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[3]},]}>actividad de la semana</Text>, que implica <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[3]},]}>actualizar tu horario</Text> de comidas con base en los <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[3]},]}>nuevos conocimientos</Text> adquiridos.
      </>
    },
    {
      "teoria": true,
      "title": "COMPROMISO CON EL CAMBIO",
      "content": <>
        Comprométete a <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[0]},]}>seguir</Text> con tu <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[0]},]}>plan de alimentación</Text> y a <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[0]},]}>revisar</Text> regularmente tu progreso. Mantén un <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[0]},]}>diario</Text> de tus <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[0]},]}>reflexiones</Text> y cambios.
      </>
    }
  ] },
   { id: 6, number: '6', exercicis:[{
      "teoria": true,
      "title": "REFLEXIÓN PERSONAL SOBRE LA NUTRICIÓN Y LA SALUD MENTAL",
      "content": <>
        Reflexionar sobre cómo nuestra <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[0]},]}>alimentación</Text> afecta nuestro <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[0]},]}>bienestar emocional</Text> es crucial. Considera cómo <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[0]},]}>los cambios</Text> en tu dieta podrían <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[0]},]}>mejorar tu salud</Text>.
      </>
    },
    {
      "teoria": true,
      "title": "IDENTIFICACIÓN DE ÁREAS DE MEJORA EN TU DIETA",
      "content": <>
        Revisa tus <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[1]},]}>hábitos alimenticios</Text> actuales y busca áreas donde puedas <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[1]},]}>hacer mejoras</Text>. Considera la inclusión de <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[1]},]}>alimentos nutritivos</Text> y la <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[1]},]}>reducción de alimentos procesados</Text>.
      </>
    },
    {
      "teoria": true,
      "title": "PLANIFICACIÓN DE UNA DIETA EQUILIBRADA",
      "content": <>
        Diseña un <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[2]},]}>plan de comidas</Text> que incluya una variedad de <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[2]},]}>nutrientes</Text> esenciales. Asegúrate de <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[2]},]}>incorporar frutas</Text>, verduras, y <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[2]},]}>proteínas magras</Text>.
      </>
    },
    {
      "teoria": true,
      "title": "IMPORTANCIA DE UN ENFOQUE PERSONALIZADO",
      "content": <>
        Es fundamental que tu <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[3]},]}>plan alimenticio</Text> sea <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[3]},]}>personalizado</Text> para tus <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[3]},]}>necesidades</Text> individuales. Considera tus <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[3]},]}>preferencias</Text> y <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[3]},]}>restricciones</Text> dietéticas.
      </>
    },
    {
      "teoria": true,
      "title": "ESTABLECIMIENTO DE OBJETIVOS REALISTAS",
      "content": <>
        Define <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[0]},]}>objetivos</Text> claros y <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[0]},]}>alcanzables</Text> para implementar cambios en tu <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[0]},]}>alimentación</Text>. Evalúa tus <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[0]},]}>progresos</Text> periódicamente.
      </>
    },
    {
      "teoria": true,
      "title": "MONITOREO Y AJUSTES CONTINUOS",
      "content": <>
        Es importante <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[1]},]}>monitorear</Text> los efectos de los <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[1]},]}>cambios</Text> en tu dieta y hacer <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[1]},]}>ajustes</Text> según sea necesario. Observa cómo afectan a tu <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[1]},]}>estado de ánimo</Text>.
      </>
    },
    {
      "teoria": true,
      "title": "EVALUACIÓN DEL IMPACTO EN LA SALUD MENTAL",
      "content": <>
        Reflexiona sobre el <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[2]},]}>impacto</Text> que los <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[2]},]}>cambios dietéticos</Text> han tenido en tu <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[2]},]}>salud mental</Text>. Ajusta tu <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[2]},]}>enfoque</Text> basado en los resultados.
      </>
    },
    {
      "teoria": true,
      "title": "PLANIFICACIÓN DE LA ACTIVIDAD DE LA SEMANA",
      "content": <>
        Prepara la <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[3]},]}>actividad de la semana</Text>, que implica <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[3]},]}>actualizar tu horario</Text> de comidas con base en los <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[3]},]}>nuevos conocimientos</Text> adquiridos.
      </>
    },
    {
      "teoria": true,
      "title": "COMPROMISO CON EL CAMBIO",
      "content": <>
        Comprométete a <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[0]},]}>seguir</Text> con tu <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[0]},]}>plan de alimentación</Text> y a <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[0]},]}>revisar</Text> regularmente tu progreso. Mantén un <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[0]},]}>diario</Text> de tus <Text style={[{fontFamily:'Rubik-Black'},{backgroundColor:lila[0]},]}>reflexiones</Text> y cambios.
      </>
    }
  ] },
  ];
 export const lessons2 = [
    { id: 1, number: '1', exercicis:[{
      "teoria": true,
      "resposta": 1,
      "title": "¿Cuál es la fórmula general de los glúcidos?",
      "content": ["C6H12O6", "CnH2nOn", "CH2O"]
    },
    {
      "teoria": true,
      "resposta": 0,
      "title": "¿Qué significa 'glykys' en griego?",
      "content": ["Dulce", "Glúcido", "Carbohidrato"]
    },
    {
      "teoria": true,
      "resposta": 1,
      "title": "¿Qué grupo funcional tienen todos los glúcidos?",
      "content": ["Grupo hidroxilo (-OH)", "Grupo carbonilo", "Grupo amino (-NH2)"]
    },
    {
      "teoria": true,
      "resposta": 0,
      "title": "¿Qué grupo carbonilo tiene una aldosa?",
      "content": ["Grupo aldehído (-CHO)", "Grupo cetónico (-CO)", "Grupo hidroxilo (-OH)"]
    },
    {
      "teoria": true,
      "resposta": 2,
      "title": "¿Qué elementos pueden contener algunos glúcidos además de C, H y O?",
      "content": ["Boro y flúor", "Cloro y potasio", "Nitrógeno, azufre y fósforo"]
    },
    {
      "teoria": true,
      "resposta": 2,
      "title": "¿Cómo se definen los glúcidos según su grupo funcional?",
      "content": ["Polialdehídos y policetonas", "Polialcoholes y poliaminas", "Polihidroxialdehídos y polihidroxicetonas"]
    },
    {
      "teoria": true,
      "resposta": 1,
      "title": "¿Qué proceso incorpora grupos amino (-NH2) a los glúcidos?",
      "content": ["Esterificación", "Aminación", "Sulfatación"]
    },
    {
      "teoria": true,
      "resposta": 0,
      "title": "¿Qué nombre alternativo es menos apropiado para los glúcidos?",
      "content": ["Hidratos de carbono", "Polihidroxialdehídos", "Polihidroxicetonas"]
    },
    {
      "teoria": true,
      "resposta": 1,
      "title": "¿Qué elemento es esencial en la constitución básica de los glúcidos?",
      "content": ["Nitrógeno", "Oxígeno", "Fósforo"]
    },
    {
      "teoria": true,
      "resposta": 2,
      "title": "¿Qué describe mejor a los glúcidos en cuanto a su estructura?",
      "content": ["Átomos de carbono hidratados", "Poliaminas con grupos hidroxilo", "Átomos de carbono unidos a grupos alcohol"]
    },
    {
      "teoria": true,
      "resposta": 0,
      "title": "¿Qué función cumplen los glúcidos en los organismos vivos?",
      "content": ["Fuente principal de energía", "Almacenamiento de información genética", "Síntesis de proteínas"]
    },
    {
      "teoria": true,
      "resposta": 2,
      "title": "¿Qué proceso incorpora ácidos como el ácido sulfúrico a los glúcidos?",
      "content": ["Aminación", "Hidrólisis", "Esterificación"]
    },
    {
      "teoria": true,
      "resposta": 1,
      "title": "¿Qué grupo funcional se encuentra en las cetosas?",
      "content": ["Grupo aldehído (-CHO)", "Grupo cetónico (-CO)", "Grupo carboxilo (-COOH)"]
    },
    {
      "teoria": true,
      "resposta": 1,
      "title": "¿Qué tipo de enlace forma el grupo carbonilo en los glúcidos?",
      "content": ["Enlace simple", "Doble enlace", "Triple enlace"]
    },
    {
      "teoria": true,
      "resposta": 0,
      "title": "¿Qué grupo funcional define a los polihidroxialdehídos?",
      "content": ["Grupo aldehído (-CHO)", "Grupo cetónico (-CO)", "Grupo hidroxilo (-OH)"]
    }] },
    { id: 2, number: '2', exercicis:[[
      {
        "teoria": true,
        "resposta": 0,
        "title": "¿Qué tipo de glúcidos no son hidrolizables?",
        "content": ["Monosacáridos", "Holósidos", "Heterósidos"]
      },
      {
        "teoria": true,
        "resposta": 1,
        "title": "¿Cómo se llaman los enlaces que unen a los monosacáridos en los ósidos?",
        "content": ["Enlaces peptídicos", "Enlaces O-glucosídicos", "Enlaces fosfodiéster"]
      },
      {
        "teoria": true,
        "resposta": 2,
        "title": "¿Cuál de los siguientes grupos se divide en oligosacáridos y polisacáridos?",
        "content": ["Monosacáridos", "Heterósidos", "Holósidos"]
      },
      {
        "teoria": true,
        "resposta": 0,
        "title": "¿Qué tipo de glúcidos están constituidos exclusivamente por monosacáridos?",
        "content": ["Holósidos", "Heterósidos", "Polisacáridos"]
      },
      {
        "teoria": true,
        "resposta": 1,
        "title": "¿Cómo se llaman los glúcidos formados por monosacáridos y otros compuestos que no son glúcidos?",
        "content": ["Holósidos", "Heterósidos", "Homopolisacáridos"]
      },
      {
        "teoria": true,
        "resposta": 2,
        "title": "¿Qué subgrupo de los holósidos está formado por la unión de entre 2 y 10 monosacáridos?",
        "content": ["Polisacáridos", "Homopolisacáridos", "Oligosacáridos"]
      },
      {
        "teoria": true,
        "resposta": 0,
        "title": "¿Qué tipo de glúcidos constituyen los monómeros a partir de los cuales se forman otros glúcidos?",
        "content": ["Monosacáridos", "Ósidos", "Holósidos"]
      },
      {
        "teoria": true,
        "resposta": 2,
        "title": "¿Qué subgrupo de los polisacáridos contiene más de un tipo de monómero?",
        "content": ["Oligosacáridos", "Homopolisacáridos", "Heteropolisacáridos"]
      },
      {
        "teoria": true,
        "resposta": 0,
        "title": "¿Qué tipo de glúcidos se descomponen en monosacáridos y otros compuestos por hidrólisis?",
        "content": ["Ósidos", "Monosacáridos", "Homopolisacáridos"]
      },
      {
        "teoria": true,
        "resposta": 1,
        "title": "¿Cuál de los siguientes glúcidos resulta de la unión de dos monosacáridos?",
        "content": ["Monosacáridos", "Disacáridos", "Homopolisacáridos"]
      },
      {
        "teoria": true,
        "resposta": 2,
        "title": "¿Qué tipo de glúcidos están formados por una sola cadena polihidroxialdehídica o polihidroxicetónica?",
        "content": ["Ósidos", "Holósidos", "Monosacáridos"]
      },
      {
        "teoria": true,
        "resposta": 1,
        "title": "¿Qué tipo de polisacáridos están formados por la repetición de un único tipo de monómero?",
        "content": ["Oligosacáridos", "Homopolisacáridos", "Heteropolisacáridos"]
      },
      {
        "teoria": true,
        "resposta": 0,
        "title": "¿Qué tipo de glúcidos incluyen carbono, hidrógeno, oxígeno y otros elementos químicos?",
        "content": ["Heterósidos", "Homopolisacáridos", "Holósidos"]
      },
      {
        "teoria": true,
        "resposta": 2,
        "title": "¿En qué subgrupo de glúcidos se encuentran los disacáridos?",
        "content": ["Polisacáridos", "Heterósidos", "Oligosacáridos"]
      },
      {
        "teoria": true,
        "resposta": 1,
        "title": "¿Qué tipo de enlaces forman los holósidos?",
        "content": ["Enlaces peptídicos", "Enlaces O-glucosídicos", "Enlaces éster"]
      }
    ]
    ] },
    { id: 3, number: '3', exercicis:[ {
      "teoria": true,
      "resposta": 2,
      "title": "¿Cómo se nombran los monosacáridos basándose en el número de carbonos?",
      "content": ["Aldosas", "Cetosas", "Con la terminación -osa"]
    },
    {
      "teoria": true,
      "resposta": 0,
      "title": "¿Cuál es la aldosa más simple?",
      "content": ["Gliceraldehído", "Dihidroxiacetona", "Glucosa"]
    },
    {
      "teoria": true,
      "resposta": 1,
      "title": "¿Cuál es la cetosa más simple?",
      "content": ["Fructosa", "Dihidroxiacetona", "Ribosa"]
    },
    {
      "teoria": true,
      "resposta": 2,
      "title": "¿Qué grupo funcional tienen tanto las aldosas como las cetosas?",
      "content": ["Grupo hidroxilo", "Grupo amino", "Grupo carbonilo"]
    },
    {
      "teoria": true,
      "resposta": 0,
      "title": "¿Qué propiedades físicas tienen los monosacáridos?",
      "content": ["Sólidos cristalinos, blancos, sabor dulce, solubles en agua", "Líquidos viscosos, incoloros, sabor amargo, insolubles en agua", "Gaseosos, transparentes, sabor agrio, solubles en aceite"]
    },
    {
      "teoria": true,
      "resposta": 1,
      "title": "¿Qué tipo de monosacárido tiene un carbonilo en el extremo de la molécula?",
      "content": ["Cetosa", "Aldosa", "Hexosa"]
    },
    {
      "teoria": true,
      "resposta": 0,
      "title": "¿Por qué los monosacáridos son solubles en agua?",
      "content": ["Porque los radicales hidroxilo (-OH) y los radicales hidrógeno (-H) establecen puentes de hidrógeno con las moléculas de agua", "Porque son moléculas hidrofóbicas", "Porque tienen un grupo carbonilo"]
    },
    {
      "teoria": true,
      "resposta": 2,
      "title": "¿Qué propiedad química les confiere el grupo carbonilo a los monosacáridos?",
      "content": ["Actividad óptica", "Hidrofobicidad", "Propiedades reductoras"]
    },
    {
      "teoria": true,
      "resposta": 1,
      "title": "¿Qué sucede con el ion cúprico (Cu2+) en la reacción de Fehling en presencia de azúcares reductores?",
      "content": ["Pasa a Fe2+", "Pasa a Cu+", "Pasa a Fe3+"]
    }, {
      "teoria": true,
      "resposta": 2,
      "title": "¿Qué color toma la solución de Fehling en presencia de azúcares reductores?",
      "content": ["Azul", "Verde", "Rojo"]
    },
    {
      "teoria": true,
      "resposta": 0,
      "title": "¿Qué propiedad química de los monosacáridos permite que se oxiden por determinados iones?",
      "content": ["La presencia del grupo carbonilo", "La presencia de grupos amino", "Su solubilidad en agua"]
    },
    {
      "teoria": true,
      "resposta": 1,
      "title": "¿Qué grupo funcional se puede asociar con los monosacáridos además del grupo carbonilo?",
      "content": ["Grupo hidroxilo", "Grupo amino", "Grupo carboxilo"]
    },
    {
      "teoria": true,
      "resposta": 0,
      "title": "¿Qué sucede con el grupo carbonilo de los monosacáridos cuando se oxida?",
      "content": ["Pasa a ácido", "Se convierte en alcohol", "Forma un enlace éster"]
    },
    {
      "teoria": true,
      "resposta": 1,
      "title": "¿Qué tipo de actividad química no presenta la dihidroxiacetona?",
      "content": ["Actividad reductora", "Actividad óptica", "Actividad oxidante"]
    },
    {
      "teoria": true,
      "resposta": 2,
      "title": "¿Qué tipo de cadena tienen los monosacáridos?",
      "content": ["Polipeptídica", "Polinucleotídica", "Polihidroxialdehídica o polihidroxicetónica"]
    },{
      "teoria": true,
      "resposta": 1,
      "title": "¿Cuántos átomos de carbono tienen las triosas?",
      "content": ["Cuatro", "Tres", "Seis"]
    },
    {
      "teoria": true,
      "resposta": 0,
      "title": "¿Qué grupo funcional tiene el gliceraldehído?",
      "content": ["Grupo aldehído", "Grupo cetónico", "Grupo hidroxilo"]
    },
    {
      "teoria": true,
      "resposta": 2,
      "title": "¿Cuál es la fórmula empírica de las triosas como el gliceraldehído y la dihidroxiacetona?",
      "content": ["C3H6O6", "C3H8O3", "C3H6O3"]
    },{
      "teoria": true,
      "resposta": 0,
      "title": "¿Cuántos átomos de carbono tienen las triosas?",
      "content": ["Tres", "Cuatro", "Seis"]
    },
    {
      "teoria": true,
      "resposta": 0,
      "title": "¿Cuál es una de las triosas mencionadas?",
      "content": ["Gliceraldehído", "Glucosa", "Fructosa"]
    },
    {
      "teoria": true,
      "resposta": 1,
      "title": "¿Cuál es la otra triosa mencionada además del gliceraldehído?",
      "content": ["Ribosa", "Dihidroxiacetona", "Galactosa"]
    },
    {
      "teoria": true,
      "resposta": 1,
      "title": "¿Qué es la estereoisomería?",
      "content": ["La existencia de moléculas con distinta fórmula molecular", "La existencia de moléculas con la misma fórmula molecular pero distinta estructura espacial", "La existencia de moléculas con distinta actividad química"]
    },
    {
      "teoria": true,
      "resposta": 2,
      "title": "¿Cuándo se produce la estereoisomería?",
      "content": ["Cuando hay un grupo cetónico", "Cuando hay un grupo hidroxilo", "Cuando hay algún átomo de carbono asimétrico"]
    },
    {
      "teoria": true,
      "resposta": 0,
      "title": "¿Qué es un carbono asimétrico?",
      "content": ["Un carbono unido a cuatro radicales diferentes", "Un carbono unido a tres radicales diferentes", "Un carbono unido a dos radicales diferentes"]
    },
    {
      "teoria": true,
      "resposta": 1,
      "title": "¿Qué monosacárido no posee carbonos asimétricos?",
      "content": ["Gliceraldehído", "Dihidroxiacetona", "Glucosa"]
    },
    {
      "teoria": true,
      "resposta": 0,
      "title": "¿Qué son los isómeros?",
      "content": ["Compuestos con la misma fórmula química pero distinta estructura", "Compuestos con distinta fórmula química y misma estructura", "Compuestos con la misma actividad óptica"]
    },
    {
      "teoria": true,
      "resposta": 2,
      "title": "¿Cómo se llaman los estereoisómeros con la misma actividad química pero distinta actividad óptica?",
      "content": ["Diastereoisómeros", "Epímeros", "Isómeros ópticos"]
    },
    {
      "teoria": true,
      "resposta": 0,
      "title": "¿Qué son los enantiómeros?",
      "content": ["Estereoisómeros que son imágenes especulares no superponibles", "Estereoisómeros que son imágenes especulares superponibles", "Estereoisómeros con distinta fórmula química"]
    },
    {
      "teoria": true,
      "resposta": 1,
      "title": "¿Qué son los diastereoisómeros?",
      "content": ["Isómeros que son imágenes especulares", "Isómeros que no son imágenes especulares", "Isómeros con la misma fórmula molecular"]
    },
    {
      "teoria": true,
      "resposta": 2,
      "title": "¿Cómo se calcula el número de isómeros ópticos que presenta una biomolécula?",
      "content": ["n^2", "2n-1", "2^n"]
    },
    {
      "teoria": true,
      "resposta": 0,
      "title": "¿Qué indica la forma D de un monosacárido?",
      "content": ["El grupo -OH del penúltimo carbono está a la derecha", "El grupo -OH del penúltimo carbono está a la izquierda", "El monosacárido desvía la luz hacia la derecha"]
    },
    {
      "teoria": true,
      "resposta": 1,
      "title": "¿Qué son los epímeros?",
      "content": ["Isómeros ópticos que son imágenes especulares", "Estereoisómeros que se diferencian en la posición del grupo -OH en un carbono", "Isómeros con distinta actividad química"]
    },
    {
      "teoria": true,
      "resposta": 2,
      "title": "¿Qué propiedad confiere la presencia de carbonos asimétricos a las moléculas?",
      "content": ["Solubilidad en agua", "Reactividad química", "Actividad óptica"]
    },
    {
      "teoria": true,
      "resposta": 0,
      "title": "¿Qué son las moléculas dextrógiras?",
      "content": ["Moléculas que desvían la luz polarizada hacia la derecha", "Moléculas que desvían la luz polarizada hacia la izquierda", "Moléculas que no desvían la luz polarizada"]
    },
    {
      "teoria": true,
      "resposta": 1,
      "title": "¿Qué indica el signo (-) en una molécula levógira?",
      "content": ["Que desvía la luz hacia la derecha", "Que desvía la luz hacia la izquierda", "Que no tiene actividad óptica"]
    },
    {
      "teoria": true,
      "resposta": 1,
      "title": "¿Qué monosacárido no presenta actividad óptica?",
      "content": ["Gliceraldehído", "Dihidroxiacetona", "Glucosa"]
    }, {
      "teoria": true,
      "resposta": 1,
      "title": "¿Cuántos átomos de carbono tienen las tetrosas?",
      "content": ["Tres", "Cuatro", "Cinco"]
    },
    {
      "teoria": true,
      "resposta": 1,
      "title": "¿Qué grupo funcional tienen las aldotetrosas en el primer carbono?",
      "content": ["Grupo cetona", "Grupo aldehído", "Grupo hidroxilo"]
    },
    {
      "teoria": true,
      "resposta": 0,
      "title": "¿Cuál es una aldotetrosa mencionada?",
      "content": ["Eritrosa", "Eritrulosa", "Dihidroxiacetona"]
    },
    {
      "teoria": true,
      "resposta": 2,
      "title": "¿Qué grupo funcional tienen las cetotetrosas en el segundo carbono?",
      "content": ["Grupo aldehído", "Grupo hidroxilo", "Grupo cetona"]
    },
    {
      "teoria": true,
      "resposta": 0,
      "title": "¿Cuál es una cetotetrosa mencionada?",
      "content": ["Eritrulosa", "Dihidroxiacetona", "Glucosa"]
    },
    {
      "teoria": true,
      "resposta": 1,
      "title": "¿Qué número de carbonos asimétricos tienen las aldotetrosas?",
      "content": ["Dos", "Tres", "Cuatro"]
    },
    {
      "teoria": true,
      "resposta": 0,
      "title": "¿Cómo se determina la configuración D o L en las aldotetrosas?",
      "content": ["Tomando como referencia el carbono asimétrico más alejado del grupo carbonilo", "Tomando como referencia el carbono asimétrico más cercano al grupo carbonilo", "Tomando como referencia el grupo funcional"]
    },
    {
      "teoria": true,
      "resposta": 1,
      "title": "¿Qué tipo de estereoisómeros son la L-eritrosa y la L-treosa?",
      "content": ["Epímeros", "Enantiómeros", "Diastereoisómeros"]
    },
    {
      "teoria": true,
      "resposta": 2,
      "title": "¿Cuántos carbonos asimétricos tienen las cetotetrosas?",
      "content": ["Dos", "Tres", "Uno"]
    },
    {
      "teoria": true,
      "resposta": 0,
      "title": "¿Cuál es el nombre común en las cetotetrosas y cetopentosas?",
      "content": ["-ulosa", "-osa", "-osa-ulosa"]
    },
    {
      "teoria": true,
      "resposta": 1,
      "title": "¿Cuál es una de las dos aldotetrosas mencionadas?",
      "content": ["Eritrosa", "Eritrulosa", "Fructosa"]
    },
    {
      "teoria": true,
      "resposta": 2,
      "title": "¿En qué carbono se encuentra el único carbono asimétrico en las cetotetrosas?",
      "content": ["Carbono 2", "Carbono 3", "Carbono 4"]
    },
    {
      "teoria": true,
      "resposta": 1,
      "title": "¿Cómo se diferencian los epímeros?",
      "content": ["En la posición del grupo -OH de un carbono asimétrico", "En la posición del grupo aldehído", "En la fórmula molecular"]
    },
    {
      "teoria": true,
      "resposta": 0,
      "title": "¿Cuál es la configuración del carbono asimétrico más alejado del grupo carbonilo en las aldotetrosas?",
      "content": ["Carbono 3", "Carbono 2", "Carbono 4"]
    },
    {
      "teoria": true,
      "resposta": 2,
      "title": "¿Qué diferencia a la L-eritrosa de la L-treosa?",
      "content": ["La posición del grupo -OH en un carbono asimétrico", "El número de átomos de carbono", "El grupo funcional presente"]
    },
    {
      "teoria": true,
      "resposta": 1,
      "title": "¿Cuántos átomos de carbono tienen las pentosas?",
      "content": ["Tres", "Cinco", "Seis"]
    },
    {
      "teoria": true,
      "resposta": 1,
      "title": "¿Cuántos carbonos asimétricos tienen las aldopentosas?",
      "content": ["Dos", "Tres", "Cuatro"]
    },
    {
      "teoria": true,
      "resposta": 0,
      "title": "¿Qué tipo de pentosa se encuentra en el ácido ribonucleico (ARN)?",
      "content": ["D-ribosa", "D-xilosa", "D-ribulosa"]
    },
    {
      "teoria": true,
      "resposta": 1,
      "title": "¿Qué pentosa se encuentra en el ácido desoxirribonucleico (ADN)?",
      "content": ["D-2-desoxirribosa", "D-ribosa", "L-arabinosa"]
    },
    {
      "teoria": true,
      "resposta": 2,
      "title": "¿Cuál es un componente del polisacárido xilana de la madera?",
      "content": ["D-2-desoxirribosa", "D-ribosa", "D-xilosa"]
    },
    {
      "teoria": true,
      "resposta": 0,
      "title": "¿Qué pentosa forma parte del polisacárido arabana en la goma arábiga?",
      "content": ["L-arabinosa", "D-ribulosa", "D-xilosa"]
    },
    {
      "teoria": true,
      "resposta": 1,
      "title": "¿Qué cetopentosa se une al dióxido de carbono en la fotosíntesis?",
      "content": ["D-ribulosa", "D-ribosa", "D-xilosa"]
    },
    {
      "teoria": true,
      "resposta": 2,
      "title": "¿Cuántas posibles estructuras moleculares tienen las aldopentosas?",
      "content": ["4", "6", "8"]
    },
    {
      "teoria": true,
      "resposta": 0,
      "title": "¿Cuál de las siguientes es una aldopentosa?",
      "content": ["D-ribosa", "D-ribulosa", "D-xilosa"]
    },
    {
      "teoria": true,
      "resposta": 1,
      "title": "¿Qué pentosa se encuentra en la madera y es un componente del polisacárido xilana?",
      "content": ["D-xilosa", "L-arabinosa", "D-ribulosa"]
    },
    {
      "teoria": true,
      "resposta": 2,
      "title": "¿Cuál es la fórmula molecular general de las pentosas?",
      "content": ["C5H10O5", "C6H12O6", "C4H8O4"]
    },
    {
      "teoria": true,
      "resposta": 1,
      "title": "¿Qué pentosa se encuentra en el ARN?",
      "content": ["D-ribosa", "D-2-desoxirribosa", "D-xilosa"]
    },
    {
      "teoria": true,
      "resposta": 0,
      "title": "¿Qué función cumple la D-ribulosa en la fotosíntesis?",
      "content": ["Se une al dióxido de carbono", "Forma parte del ARN", "Es un componente de la goma arábiga"]
    },
    {
      "teoria": true,
      "resposta": 2,
      "title": "¿Qué pentosa se encuentra en la goma arábiga?",
      "content": ["D-xilosa", "D-ribulosa", "L-arabinosa"]
    },
    {
      "teoria": true,
      "resposta": 1,
      "title": "¿Qué tipo de estructura tiene la D-ribulosa?",
      "content": ["Cetopentosa", "Aldopentosa", "Tetrosa"]
    },
    {
      "teoria": true,
      "resposta": 0,
      "title": "¿Qué pentosa es importante en el ADN?",
      "content": ["D-2-desoxirribosa", "D-ribosa", "D-xilosa"]
    }, {
      "teoria": true,
      "resposta": 2,
      "title": "¿Cuántos átomos de carbono tienen las hexosas?",
      "content": ["Cuatro", "Cinco", "Seis"]
    },
    {
      "teoria": true,
      "resposta": 2,
      "title": "¿Cuántos carbonos asimétricos tienen las aldohexosas?",
      "content": ["Cuatro", "Tres", "Dos"]
    },
    {
      "teoria": true,
      "resposta": 0,
      "title": "¿Cuál es una aldohexosa mencionada?",
      "content": ["Glucosa", "Fructosa", "Ribosa"]
    },
    {
      "teoria": true,
      "resposta": 0,
      "title": "¿Qué hexosa es conocida por ser el azúcar de uva?",
      "content": ["Glucosa", "Manosa", "Galactosa"]
    },
    {
      "teoria": true,
      "resposta": 0,
      "title": "¿Cuál es una cetohexosa mencionada?",
      "content": ["Fructosa", "Galactosa", "Glucosa"]
    },
    {
      "teoria": true,
      "resposta": 0,
      "title": "¿Qué tipo de enlace se forma cuando la glucosa se cicla en solución?",
      "content": ["Enlace hemiacetal", "Enlace glucosídico", "Enlace ester"]
    },
    {
      "teoria": true,
      "resposta": 0,
      "title": "¿Cómo se denomina el carbono asimétrico en la estructura cíclica de la glucosa?",
      "content": ["Carbono anomérico", "Carbono hemiacetálico", "Carbono quiral"]
    },
    {
      "teoria": true,
      "resposta": 0,
      "title": "¿En qué posición está el grupo -OH en el anómero α de la glucosa?",
      "content": ["En posición trans", "En posición cis", "En el mismo lado del plano"]
    },
    {
      "teoria": true,
      "resposta": 1,
      "title": "¿En qué posición está el grupo -OH en el anómero β de la glucosa?",
      "content": ["En posición cis", "En posición trans", "En el mismo plano"]
    },
    {
      "teoria": true,
      "resposta": 0,
      "title": "¿Qué forma puede adoptar la estructura cíclica de la glucosa en el espacio?",
      "content": ["Conformación de silla", "Conformación de tetraedro", "Conformación de triángulo"]
    },
    {
      "teoria": true,
      "resposta": 0,
      "title": "¿Cuál es la estructura cíclica de la glucosa que se asemeja a un hexágono?",
      "content": ["Glucopiranosa", "Glucofuranosa", "Glucosa"]
    },
    {
      "teoria": true,
      "resposta": 0,
      "title": "¿Qué conformación tiene la glucosa cuando los enlaces están orientados en el espacio?",
      "content": ["Conformación de nave", "Conformación de prisma", "Conformación de tetraedro"]
    },
    {
      "teoria": true,
      "resposta": 0,
      "title": "¿Cómo se denomina la estructura cíclica de la ribosa?",
      "content": ["Ribofuranosa", "Ribopiranosa", "Ribosa"]
    },
    {
      "teoria": true,
      "resposta": 1,
      "title": "¿Cuál de las siguientes hexosas no es una aldohexosa?",
      "content": ["Fructosa", "Glucosa", "Galactosa"]
    },
    {
      "teoria": true,
      "resposta": 0,
      "title": "¿En qué tipo de estructura cíclica se encuentra la glucosa en solución acuosa?",
      "content": ["Hexagonal", "Pentagonal", "Lineal"]
    }] },
    { id: 4, number: '4', exercicis:[  {
      "teoria": true,
      "resposta": 1,
      "title": "¿Qué tipo de enlace se forma entre un -OH y un compuesto aminado?",
      "content": ["Enlace O-glucosídico", "Enlace N-glucosídico", "Enlace peptídico"]
    },
    {
      "teoria": true,
      "resposta": 2,
      "title": "¿Cuál es la característica principal de un enlace N-glucosídico?",
      "content": ["Se forma entre dos grupos -OH", "Se forma entre dos carbonos anoméricos", "Se forma entre un -OH y un compuesto aminado"]
    },
    {
      "teoria": true,
      "resposta": 0,
      "title": "¿Qué tipo de enlace se forma entre dos monosacáridos ciclados?",
      "content": ["Enlace O-glucosídico", "Enlace N-glucosídico", "Enlace peptídico"]
    },
    {
      "teoria": true,
      "resposta": 0,
      "title": "¿Qué tipo de enlace O-glucosídico se forma si el primer monosacárido es α?",
      "content": ["α-glucosídico", "β-glucosídico", "γ-glucosídico"]
    },
    {
      "teoria": true,
      "resposta": 1,
      "title": "¿Qué tipo de enlace O-glucosídico se forma si el primer monosacárido es β?",
      "content": ["β-glucosídico", "α-glucosídico", "γ-glucosídico"]
    },
    {
      "teoria": true,
      "resposta": 0,
      "title": "¿Qué sucede durante la formación de un enlace O-glucosídico?",
      "content": ["Se elimina una molécula de agua", "Se forma un grupo carbonilo", "Se añade una molécula de agua"]
    },
    {
      "teoria": true,
      "resposta": 0,
      "title": "¿Cómo se denomina el proceso por el cual se forma un enlace O-glucosídico?",
      "content": ["Condensación", "Hidrólisis", "Oxidación"]
    },
    {
      "teoria": true,
      "resposta": 2,
      "title": "¿Qué tipo de disacárido no tiene poder reductor?",
      "content": ["Dicarbonílico", "Monocarbonílico", "No tiene disacáridos sin poder reductor"]
    },
    {
      "teoria": true,
      "resposta": 0,
      "title": "¿Qué prueba se utiliza para comprobar el poder reductor de los disacáridos?",
      "content": ["Reacción de Fehling", "Reacción de Tollens", "Reacción de Benedict"]
    },
    {
      "teoria": true,
      "resposta": 0,
      "title": "¿Cómo se rompe un enlace O-glucosídico?",
      "content": ["Mediante hidrólisis", "Mediante condensación", "Mediante oxidación"]
    },
    {
      "teoria": true,
      "resposta": 1,
      "title": "¿Qué indica la presencia de un grupo OH libre en un disacárido?",
      "content": ["Que el disacárido es monocarbonílico y tiene poder reductor", "Que el disacárido es dicarbonílico y no tiene poder reductor", "Que el disacárido está en forma lineal"]
    },
    {
      "teoria": true,
      "resposta": 0,
      "title": "¿Qué tipo de enlace se forma entre el C1 de una α-D-glucopiranosa y el C4 de otra glucopiranosa?",
      "content": ["α(1→4)", "β(1→4)", "α(1→6)"]
    },
    {
      "teoria": true,
      "resposta": 2,
      "title": "¿Qué tipo de enlace se forma entre dos -OH de monosacáridos ciclados?",
      "content": ["Enlace O-glucosídico", "Enlace N-glucosídico", "Enlace peptídico"]
    },
    {
      "teoria": true,
      "resposta": 1,
      "title": "¿Qué ocurre durante la formación de un enlace glucosídico?",
      "content": ["Se elimina una molécula de agua", "Se añade una molécula de agua", "Se forma un enlace iónico"]
    },
    {
      "teoria": true,
      "resposta": 2,
      "title": "¿Qué tipo de disacárido tiene un poder reductor si el enlace involucra un carbono anomérico y otro carbono no anomérico?",
      "content": ["Dicarbonílico", "Tricarbonílico", "Monocarbonílico"]
    }] },
    { id: 5, number: '5' },
    { id: 6, number: '6' }
  ];
 
export default function inicidiet(){
  const scrollViewRef = useRef();

  const handleScrollToSpot = () => {
    // Scroll to a specific y-offset
    // You can adjust this value as needed
    scrollViewRef.current.scrollToEnd({ animated: true });
  };

  
    return (
      <View style={styles.container}>       

 <ScrollView ref={scrollViewRef}  >
             <LinearGradient
                colors={["transparent", "rgba(0,0,0,0.9)"]}
                style={{ width, height, position: "absolute",zIndex:99999999 ,top:height }}
                start={{ x: 0.5, y: 0 }}
                end={{ x: 0.5, y: 0.5 }}
                pointerEvents="none"  
             />
       <LinearGradient
        colors={[ "rgba(0,0,0,0.9)", "rgba(0,0,0,1)"]}
        style={{ width, height, position: "absolute",zIndex:99999999,top:2*height }}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 0.4 }}
         pointerEvents="none"  
      />
   
          <LanguageLearnerApp coursename={"Cyber Pillows"}   color={2} anterior={0} titol ={"Cyberattacks "} lessons1={lessons1a1} estica={"/courses/Business/apart1/"} />
          <LanguageLearnerApp  lessons1={lessons2}  color={3} anterior={6} titol={"Social engineering attacks"} estica={"/courses/Business/apart2/"} />
          <LanguageLearnerApp  lessons1={lessons2}  color={0} anterior={12} titol={"Network attacks "} estica={"/courses/Business/apart2/"} />
     
        
         </ScrollView>
        <TouchableOpacity style={styles.title} onPress={handleScrollToSpot }><AntDesign name="arrowdown" size={40} color="white" /></TouchableOpacity>
        <Main/>
      </View>)
}

const styles = StyleSheet.create({

    container: {
      flex: 1,
      overflow:'hidden',
      backgroundColor: '#f0f0f0',
    },
    linearGradient: {
      paddingHorizontal: 5,
      paddingVertical: 0,
    },
    title: {
      flex:1,
      textAlign: 'center',
      fontSize: 40,
      position: 'absolute',
      marginBottom:10,
      zIndex: 1,
      fontWeight: 'bold',

      letterSpacing:-1,
   
      flexDirection: 'row',
    alignItems: 'center',
      color: 'white',
      backgroundColor: "#232531",
      borderRadius: 50,
      
      flexDirection: 'row',
 
      justifyContent: 'center',
      width: width*0.15,
      height: width*0.15,
      marginLeft:width*0.8,
      marginTop:height*0.85,
    },
   
 
  });
 
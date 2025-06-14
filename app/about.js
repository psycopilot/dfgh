import Main from '../src/main';
import React from "react";
import {Link} from "expo-router";
import { View, Text, StyleSheet,ScrollView, TouchableOpacity} from "react-native";
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { useRouter } from 'expo-router';
import LanguageLearnerApp from '../src/camino';

 
  const direccions = ['/about', '/AItalk/chat', '/orange','/holis','e'];
export const lessons1a1 = [
    {id: 1,
    number: '1',
    exercicis:[
      {
        "teoria": true,
        "title": "Niveles de Organización de la Materia Viva",
        "content": ""
      },
    
      {
        "teoria": true,
        "resposta":1,
        "title": "¿Cuántos es 1 más 1?",
        "content": ["1","2","3"]
      },
      {
        "teoria": true,
        "resposta": 1,
        "title": "¿Qué es una molécula?",
        "content": ["Un tipo de átomo", "La unión estable de dos o más átomos", "Un enlace entre dos átomos"]
      },
      {
        "teoria": true,
        "resposta": 1,
        "title": "¿Qué ocurre cuando se forman enlaces entre átomos?",
        "content": ["Se requiere más energía que para mantener los átomos separados", "Se requiere menos energía que para mantener los átomos separados", "No se requiere energía"]
      },
      {
        "teoria": true,
        "resposta": 0,
        "title": "¿Qué se necesita para romper un enlace fuerte?",
        "content": ["Una gran cantidad de energía", "Una pequeña cantidad de energía", "No se necesita energía"]
      },
      {
        "teoria": true,
        "resposta": 1,
        "title": "¿Qué tipo de enlace une átomos de una misma molécula o red cristalina?",
        "content": ["Enlaces intermoleculares", "Enlaces intramoleculares", "Enlaces débiles"]
      },
      {
        "teoria": true,
        "resposta": 2,
        "title": "¿Cuál es la diferencia principal entre enlaces intramoleculares e intermoleculares?",
        "content": ["Los intramoleculares unen moléculas entre sí y los intermoleculares unen átomos", "Los intramoleculares son más débiles que los intermoleculares", "Los intramoleculares unen átomos de una misma molécula y los intermoleculares unen unas moléculas con otras"]
      },
      {
        "teoria": true,
        "resposta": 1,
        "title": "¿Qué tipo de enlaces son generalmente más débiles?",
        "content": ["Enlaces intramoleculares", "Enlaces intermoleculares", "Enlaces fuertes"]
      },
      {
        "teoria": true,
        "resposta": 0,
        "title": "¿Qué es necesario para romper enlaces entre átomos?",
        "content": ["Aplicar energía", "Aplicar presión", "Enfriar la molécula"]
      },
      {
        "teoria": true,
        "resposta": 1,
        "title": "¿Qué tipo de enlace requiere menos energía para romperse?",
        "content": ["Enlace fuerte", "Enlace débil", "Enlace intramolecular"]
      },
      {
        "teoria": true,
        "resposta": 1,
        "title": "¿Cuál de las siguientes afirmaciones es correcta sobre los niveles de organización de la materia viva?",
        "content": ["Los átomos se forman mediante la unión de moléculas", "Las moléculas están formadas por enlaces entre átomos", "Los enlaces no son necesarios para la formación de moléculas"]
      },
      {
        "teoria": true,
        "resposta": 2,
        "title": "¿Qué estudiaremos a lo largo del curso en relación con los enlaces?",
        "content": ["Solo los enlaces intermoleculares", "Solo los enlaces intramoleculares", "Los enlaces más importantes en biología"]
      },  {
        "teoria": true,
        "resposta": 1,
        "title": "¿Qué es un enlace covalente?",
        "content": ["La transferencia de electrones entre átomos", "La compartición de electrones entre átomos", "Una atracción entre iones de cargas opuestas"]
      },
      {
        "teoria": true,
        "resposta": 2,
        "title": "¿Cómo se forma un enlace iónico?",
        "content": ["Por la compartición de electrones", "Por la formación de un enlace covalente", "Por la transferencia de electrones de un átomo a otro"]
      },
      {
        "teoria": true,
        "resposta": 1,
        "title": "¿Qué establece la regla del octeto?",
        "content": ["Los átomos tienen tendencia a alcanzar dos electrones en su capa de valencia", "Los átomos tienen tendencia a alcanzar ocho electrones en su capa de valencia", "Los átomos tienden a perder todos sus electrones de valencia"]
      },
      {
        "teoria": true,
        "resposta": 2,
        "title": "¿Qué excepción existe para la regla del octeto?",
        "content": ["El carbono y el oxígeno", "El sodio y el cloro", "El hidrógeno y el litio"]
      },
      {
        "teoria": true,
        "resposta": 1,
        "title": "¿Qué tipo de átomos forman un enlace covalente?",
        "content": ["Átomos con baja electronegatividad", "Átomos con electronegatividad similar y elevada", "Átomos con alta diferencia de electronegatividad"]
      },
      {
        "teoria": true,
        "resposta": 2,
        "title": "¿Qué es la electronegatividad?",
        "content": ["La capacidad de un átomo para perder electrones", "La capacidad de un átomo para compartir electrones", "La capacidad de un átomo para atraer los electrones de un enlace"]
      },
      {
        "teoria": true,
        "resposta": 0,
        "title": "En un enlace covalente, ¿qué sucede con los electrones?",
        "content": ["Se comparten entre los átomos", "Se transfieren de un átomo a otro", "Se pierden en el proceso de enlace"]
      },
      {
        "teoria": true,
        "resposta": 1,
        "title": "¿Qué tipo de enlace covalente ocurre cuando los átomos que comparten electrones son iguales?",
        "content": ["Enlace covalente polar", "Enlace covalente apolar", "Enlace iónico"]
      },
      {
        "teoria": true,
        "resposta": 2,
        "title": "¿Cuál es un ejemplo de un enlace covalente apolar?",
        "content": ["H₂O", "NH₃", "O₂"]
      },
      {
        "teoria": true,
        "resposta": 2,
        "title": "En un enlace covalente polar, ¿qué sucede debido a la diferencia de electronegatividad?",
        "content": ["No hay efecto significativo", "Los electrones se transfieren completamente", "Se forma un dipolo con cargas parciales positiva y negativa"]
      },
      {
        "teoria": true,
        "resposta": 0,
        "title": "¿Qué carga parcial tiene la zona del átomo más electronegativo en un enlace covalente polar?",
        "content": ["Carga parcial negativa", "Carga parcial positiva", "Carga neutra"]
      },
      {
        "teoria": true,
        "resposta": 2,
        "title": "¿Qué molécula es un ejemplo de un enlace covalente polar?",
        "content": ["O₂", "N₂", "H₂O"]
      },  {
        "teoria": true,
        "resposta": 1,
        "title": "¿Qué tipo de átomos forman un enlace iónico?",
        "content": ["Átomos con similar electronegatividad", "Átomos con distinta electronegatividad", "Átomos no metálicos"]
      },
      {
        "teoria": true,
        "resposta": 2,
        "title": "¿Qué sucede con el átomo más electronegativo en un enlace iónico?",
        "content": ["Se convierte en un catión", "Pierde electrones", "Se convierte en un anión"]
      },
      {
        "teoria": true,
        "resposta": 2,
        "title": "¿Qué tipo de átomo tiende a perder electrones en un enlace iónico?",
        "content": ["No metal", "Anión", "Metal"]
      },
      {
        "teoria": true,
        "resposta": 0,
        "title": "¿Qué estructura forman los compuestos iónicos?",
        "content": ["Una red cristalina de iones positivos y negativos", "Moléculas discretas", "Cadenas de átomos"]
      },
      {
        "teoria": true,
        "resposta": 2,
        "title": "¿Qué sucede con el metal en un enlace iónico?",
        "content": ["Gana electrones y se convierte en anión", "Mantiene sus electrones y se convierte en catión", "Pierde electrones y se convierte en catión"]
      },
      {
        "teoria": true,
        "resposta": 0,
        "title": "¿Cuál es un ejemplo de un compuesto iónico?",
        "content": ["Cloruro de sodio", "Dióxido de carbono", "Agua"]
      },
        {
          "teoria": true,
          "resposta": 1,
          "title": "¿Qué tipo de enlaces determinan las propiedades químicas de las sustancias?",
          "content": ["Enlaces intermoleculares", "Enlaces intramoleculares", "Enlaces débiles"]
        },
        {
          "teoria": true,
          "resposta": 0,
          "title": "¿Qué sucede cuando se rompen los enlaces intramoleculares?",
          "content": ["Se produce un cambio químico", "Se determina el punto de fusión", "Se produce un cambio físico"]
        },
        {
          "teoria": true,
          "resposta": 1,
          "title": "¿Qué tipo de enlaces afectan las propiedades físicas de las sustancias?",
          "content": ["Enlaces intramoleculares", "Enlaces intermoleculares", "Enlaces iónicos"]
        },
        {
          "teoria": true,
          "resposta": 0,
          "title": "¿Qué son las fuerzas intermoleculares?",
          "content": ["Fuerzas de atracción entre las moléculas de las sustancias covalentes", "Fuerzas que mantienen unidos los átomos en una molécula", "Fuerzas que repelen a los iones en un compuesto iónico"]
        },
        {
          "teoria": true,
          "resposta": 2,
          "title": "¿Cuándo aparecen las fuerzas intermoleculares en los gases?",
          "content": ["Cuando se calienta el gas", "Cuando el gas se expande", "Cuando se reduce la temperatura del gas"]
        },
        {
          "teoria": true,
          "resposta": 1,
          "title": "¿Qué indica un punto de fusión o ebullición bajo en una sustancia covalente?",
          "content": ["Fuertes fuerzas intermoleculares", "Débiles fuerzas intermoleculares", "Fuertes enlaces intramoleculares"]
        },
        
  {
    "teoria": true,
    "resposta": 1,
    "title": "¿Qué tipo de interacciones son las fuerzas de Van der Waals?",
    "content": ["Interacciones fuertes y de largo alcance", "Interacciones de débil atracción y de corto alcance", "Interacciones electromagnéticas de alto alcance"]
  },
  {
    "teoria": true,
    "resposta": 0,
    "title": "¿Qué tipo de moléculas están involucradas en las fuerzas dipolo-dipolo?",
    "content": ["Moléculas polares (dipolos permanentes)", "Moléculas no polares", "Iones positivos y negativos"]
  },
  {
    "teoria": true,
    "resposta": 2,
    "title": "¿Qué ocurre en las fuerzas dipolo-dipolo inducido?",
    "content": ["Dos moléculas no polares se atraen", "Dos dipolos permanentes interactúan", "Moléculas polares inducen un dipolo en moléculas no polares cercanas"]
  },
  {
    "teoria": true,
    "resposta": 2,
    "title": "¿Qué tipo de moléculas están involucradas en las fuerzas de dispersión?",
    "content": ["Moléculas polares", "Iones", "Moléculas apolares"]
  },
  {
    "teoria": true,
    "resposta": 0,
    "title": "¿Qué puede causar un dipolo instantáneo en una molécula apolar?",
    "content": ["Una asimetría en la distribución de carga", "Una interacción iónica", "Un enlace covalente"]
  },
  {
    "teoria": true,
    "resposta": 1,
    "title": "¿Qué sucede con las fuerzas de dispersión a medida que aumenta el tamaño molecular?",
    "content": ["Disminuyen", "Aumentan", "Permanecen iguales"]
  },
  {
    "teoria": true,
    "resposta": 0,
    "title": "¿Qué tipo de fuerza aparece entre dipolos permanentes?",
    "content": ["Fuerzas dipolo-dipolo", "Fuerzas dipolo inducido-dipolo", "Fuerzas de dispersión"]
  },
  {
    "teoria": true,
    "resposta": 2,
    "title": "¿Qué fuerza atractiva aparece entre un dipolo permanente y uno inducido?",
    "content": ["Fuerzas dipolo-dipolo", "Fuerzas de dispersión", "Fuerzas dipolo-dipolo inducido"]
  },
  {
    "teoria": true,
    "resposta": 2,
    "title": "¿Qué causa la creación de un dipolo inducido en una molécula vecina?",
    "content": ["Una molécula apolar cercana", "Una interacción iónica", "Un dipolo instantáneo en una molécula apolar"]
  },
  {
    "teoria": true,
    "resposta": 1,
    "title": "¿Qué efecto tiene el momento dipolar en la fuerza atractiva entre dipolos?",
    "content": ["No tiene efecto", "Cuanto mayor es el momento dipolar, mayor es la fuerza atractiva", "Cuanto menor es el momento dipolar, mayor es la fuerza atractiva"]
  },
  {
    "teoria": true,
    "resposta": 0,
    "title": "¿Qué tipo de enlace es el enlace de hidrógeno?",
    "content": ["Un tipo de fuerza dipolo-dipolo", "Un tipo de fuerza de dispersión", "Un tipo de enlace covalente"]
  },
  {
    "teoria": true,
    "resposta": 2,
    "title": "¿Qué tipo de átomos se unen con el hidrógeno en los enlaces de hidrógeno?",
    "content": ["Átomos de tamaño grande y baja electronegatividad", "Átomos de tamaño pequeño y baja electronegatividad", "Átomos de tamaño pequeño y alta electronegatividad"]
  },
  {
    "teoria": true,
    "resposta": 1,
    "title": "¿Cómo son las interacciones de los enlaces de hidrógeno comparadas con las interacciones dipolo-dipolo normales?",
    "content": ["Más débiles", "Más fuertes", "Igual de fuertes"]
  },
  {
    "teoria": true,
    "resposta": 0,
    "title": "¿Por qué el agua es un líquido a temperatura ambiente y no un gas como el H₂S?",
    "content": ["Debido a los enlaces de hidrógeno", "Debido a las fuerzas de dispersión", "Debido a las fuerzas dipolo-dipolo normales"]
  },
  {
    "teoria": true,
    "resposta": 2,
    "title": "¿Qué carga parcial tiene la zona del átomo más electronegativo en un dipolo?",
    "content": ["Carga parcial positiva", "Carga neutra", "Carga parcial negativa"]
  },
  {
    "teoria": true,
    "resposta": 2,
    "title": "¿En qué estructuras dentro de las proteínas y ácidos nucleicos son importantes los enlaces de hidrógeno?",
    "content": ["Estructura primaria", "Estructura de enlace peptídico", "Estructura secundaria, terciaria y cuaternaria"]
  },
  {
    "teoria": true,
    "resposta": 0,
    "title": "¿Entre qué moléculas pueden establecerse los enlaces de hidrógeno?",
    "content": ["Entre moléculas diferentes o regiones diferentes dentro de la misma molécula", "Solo entre moléculas diferentes", "Solo entre regiones diferentes dentro de la misma molécula"]
  },
  {
    "teoria": true,
    "resposta": 2,
    "title": "¿Cómo se llaman las sustancias que no son solubles en agua?",
    "content": ["Hidrofílicas", "Polares", "Hidrofóbicas o apolares"]
  },
  {
    "teoria": true,
    "resposta": 2,
    "title": "¿Qué tipo de enlace es responsable en parte de la estructura secundaria de las proteínas?",
    "content": ["Enlace iónico", "Enlace covalente", "Enlace de hidrógeno"]
  },
  {
    "teoria": true,
    "resposta": 0,
    "title": "¿Qué efecto tienen los enlaces de hidrógeno en los puntos de fusión y ebullición de las sustancias?",
    "content": ["Los aumentan", "Los disminuyen", "No tienen efecto"]
  }


   
      
      
   ] },
    { id: 2, number: '2', exercicis:[ {
      "teoria": true,
      "resposta": 1,
      "title": "¿Qué son los bioelementos?",
      "content": ["Elementos encontrados solo en plantas", "Elementos que se encuentran en la materia viva", "Elementos que se encuentran solo en minerales"]
    },
    {
      "teoria": true,
      "resposta": 2,
      "title": "¿Qué nombre reciben las moléculas que constituyen todos los seres vivos?",
      "content": ["Bioelementos", "Moléculas inorgánicas", "Biomoléculas o principios inmediatos"]
    },
    {
      "teoria": true,
      "resposta": 0,
      "title": "¿Qué porcentaje de la materia viva está constituido por los bioelementos primarios?",
      "content": ["96 %", "4 %", "Menos del 0,1 %"]
    },
    {
      "teoria": true,
      "resposta": 1,
      "title": "¿Qué bioelemento no es un bioelemento primario?",
      "content": ["Oxígeno (O)", "Calcio (Ca)", "Carbono (C)"]
    },
    {
      "teoria": true,
      "resposta": 0,
      "title": "¿Qué bioelemento es considerado un bioelemento secundario indispensable?",
      "content": ["Calcio (Ca)", "Oxígeno (O)", "Carbono (C)"]
    },
    {
      "teoria": true,
      "resposta": 2,
      "title": "¿Qué característica diferencia a los bioelementos secundarios variables?",
      "content": ["Son imprescindibles para todos los organismos", "Constituyen el 96 % de la materia viva", "Pueden faltar en algunos organismos"]
    },
    {
      "teoria": true,
      "resposta": 1,
      "title": "¿Qué proporción de la materia viva constituyen los bioelementos secundarios?",
      "content": ["96 %", "Aproximadamente 4 %", "Menos del 0,1 %"]
    },
    {
      "teoria": true,
      "resposta": 2,
      "title": "¿Qué proporción de la materia viva constituyen los oligoelementos?",
      "content": ["96 %", "Aproximadamente 4 %", "Inferior al 0,1 %"]
    },
    {
      "teoria": true,
      "resposta": 0,
      "title": "¿Qué ocurre si falta totalmente un oligoelemento esencial en un organismo?",
      "content": ["Provoca su muerte", "No afecta al organismo", "Mejora su funcionamiento"]
    },
    {
      "teoria": true,
      "resposta": 0,
      "title": "¿Qué bioelemento es un oligoelemento que aparece en la mayoría de los organismos?",
      "content": ["Hierro (Fe)", "Calcio (Ca)", "Oxígeno (O)"]
    },{
      "teoria": true,
      "title": "Los Bioelementos Primarios",
      "content": ""
    },
    {
      "teoria": true,
      "resposta": 0,
      "title": "¿Cuál es el porcentaje aproximado de la materia viva constituida por bioelementos primarios?",
      "content": ["Aproximadamente el 96%.", "Aproximadamente el 4%.", "Menos del 0.1%."]
    },
    {
      "teoria": true,
      "resposta": 0,
      "title": "¿Qué elementos forman parte de los bioelementos primarios?",
      "content": ["Oxígeno (O), Carbono (C), Hidrógeno (H), Nitrógeno (N), Fósforo (P) y Azufre (S).", "Calcio (Ca), Sodio (Na), Potasio (K), Magnesio (Mg), Cloro (Cl) y Hierro (Fe).", "Boro (B), Flúor (F), Yodo (I), Cobre (Cu) y Zinc (Zn)."]
    },
    {
      "teoria": true,
      "resposta": 0,
      "title": "¿Por qué es esencial el carbono para las biomoléculas orgánicas?",
      "content": ["Porque puede formar enlaces covalentes con otros carbonos y con diferentes radicales, creando una gran variedad de moléculas.", "Porque es el elemento más abundante en la atmósfera y se encuentra en grandes cantidades.", "Porque tiene la capacidad de formar enlaces iónicos con otros elementos."]
    },
    {
      "teoria": true,
      "resposta": 0,
      "title": "¿Qué tipo de enlaces permite formar el hidrógeno con otros bioelementos primarios?",
      "content": ["Enlaces covalentes simples.", "Enlaces covalentes dobles y triples.", "Enlaces iónicos."]
    },
    {
      "teoria": true,
      "resposta": 0,
      "title": "¿Cómo influye la electronegatividad del oxígeno en la formación de moléculas?",
      "content": ["El oxígeno atrae electrones, creando polos eléctricos y haciendo que las moléculas sean solubles en agua.", "El oxígeno facilita la formación de enlaces iónicos entre átomos.", "El oxígeno disminuye la solubilidad de las moléculas en líquidos polares."]
    },
    {
      "teoria": true,
      "resposta": 0,
      "title": "¿Qué papel juega el nitrógeno en los aminoácidos y ácidos nucleicos?",
      "content": ["Forma grupos amino en los aminoácidos y bases nitrogenadas en los ácidos nucleicos.", "Forma enlaces iónicos en las proteínas y lípidos.", "Es un componente estructural en los huesos y dientes."]
    },
    {
      "teoria": true,
      "resposta": 0,
      "title": "¿Cuál es la función de los radicales sulfhidrilo (-SH) en las proteínas?",
      "content": ["Forman puentes disulfuro que mantienen la estructura tridimensional de las proteínas.", "Forman enlaces covalentes con el oxígeno en las grasas.", "Son esenciales para la formación de la estructura básica de los carbohidratos."]
    },
    {
      "teoria": true,
      "resposta": 0,
      "title": "¿Qué función tiene el fósforo en la formación de ATP?",
      "content": ["Forma enlaces ricos en energía que se rompen para liberar energía necesaria para la célula.", "Forma parte de la estructura de los lípidos en las membranas celulares.", "Actúa como un tampón para regular el pH en el medio interno."]
    },
    {
      "teoria": true,
      "resposta": 0,
      "title": "¿Qué diferencia hay entre los bioelementos secundarios e los oligoelementos?",
      "content": ["Los bioelementos secundarios están presentes en mayores cantidades y son esenciales para varias funciones celulares, mientras que los oligoelementos están presentes en pequeñas cantidades y son esenciales para funciones específicas.", "Los oligoelementos están presentes en mayores cantidades que los bioelementos secundarios.", "Los bioelementos secundarios son menos importantes para los organismos que los oligoelementos."]
    },
    {
      "teoria": true,
      "resposta": 0,
      "title": "¿Cuál es la principal característica del carbono que le permite formar estructuras tridimensionales?",
      "content": ["Forma enlaces covalentes que forman los vértices de un tetraedro, permitiendo estructuras complejas.", "Es el bioelemento más abundante en la atmósfera, lo que facilita su unión con otros átomos.", "Tiene una alta electronegatividad que estabiliza los enlaces con el hidrógeno."]
    },
    {
      "teoria": true,
      "resposta": 0,
      "title": "¿Por qué las moléculas formadas solo por carbono e hidrógeno son covalentes apolares?",
      "content": ["Porque el hidrógeno y el carbono tienen electronegatividades similares, haciendo que los enlaces sean equitativos.", "Porque el oxígeno en estas moléculas crea una carga polar.", "Porque el carbono forma enlaces iónicos con el hidrógeno."]
    },
    {
      "teoria": true,
      "resposta": 0,
      "title": "¿Cómo contribuye el oxígeno a la respiración aeróbica en los seres vivos?",
      "content": ["Oxida compuestos de carbono, liberando energía durante la ruptura de enlaces.", "Forma enlaces covalentes con el nitrógeno para liberar energía.", "Actúa como un tampón para regular el equilibrio ácido-base."]
    },
    {
      "teoria": true,
      "resposta": 0,
      "title": "¿Qué tipo de moléculas solubles en agua pueden formarse gracias a los radicales polares del oxígeno?",
      "content": ["Moléculas que contienen grupos funcionales como -OH, -CHO y -COOH.", "Moléculas que contienen solo carbono e hidrógeno.", "Moléculas con enlaces iónicos entre átomos."]
    },
    {
      "teoria": true,
      "resposta": 0,
      "title": "¿Cómo afecta la presencia del fósforo a la estructura de los huesos y dientes?",
      "content": ["Forma parte de la matriz mineral que proporciona resistencia a estos tejidos.", "Forma enlaces iónicos con el oxígeno en la estructura de los huesos.", "Es un componente esencial en la estructura básica de las proteínas."]
    },
    {
      "teoria": true,
      "resposta": 0,
      "title": "¿Qué rol tienen los bioelementos primarios en la formación de biomoléculas como glucosa y ADN?",
      "content": ["Son componentes fundamentales en la estructura y función de estas biomoléculas.", "Solo forman parte de la estructura básica de lípidos y proteínas.", "Se encuentran en menor proporción en comparación con los bioelementos secundarios."]
    },
    {
      "teoria": true,
      "resposta": 0,
      "title": "¿Qué función tienen los enlaces covalentes formados por el carbono en las biomoléculas?",
      "content": ["Permiten la formación de largas cadenas y estructuras tridimensionales complejas.", "Facilitan la formación de enlaces iónicos entre diferentes átomos.", "Son responsables de la solubilidad de las moléculas en líquidos polares."]
    },
    {
      "teoria": true,
      "resposta": 0,
      "title": "¿Qué papel desempeña el calcio en el cuerpo humano?",
      "content": ["Es fundamental para la formación de huesos y dientes, contracción muscular, coagulación sanguínea, y señalización celular.", "Actúa únicamente en el transporte de nutrientes.", "Solo es necesario para la síntesis de proteínas."]
    },
    {
      "teoria": true,
      "resposta": 1,
      "title": "¿Qué función cumple el magnesio en el organismo?",
      "content": ["Solo regula el equilibrio hídrico.", "Participa en la síntesis y degradación del ATP, replicación del ADN, contracción muscular y control del nivel de calcio.", "Es esencial únicamente para la formación de huesos."]
    },
    {
      "teoria": true,
      "resposta": 2,
      "title": "¿Cómo influye el sodio en la presión arterial?",
      "content": ["No tiene un impacto significativo en la presión arterial.", "Un exceso de sodio puede causar hipertensión y aumentar el riesgo de enfermedades cardiovasculares.", "Reduce la presión arterial al disminuir la cantidad de agua en el cuerpo."]
    },
    {
      "teoria": true,
      "resposta": 0,
      "title": "¿Qué función cumple el potasio en la transmisión de señales nerviosas?",
      "content": ["Solo es relevante para la digestión de nutrientes.", "Facilita la transmisión de impulsos eléctricos a través de neuronas y músculos, manteniendo el equilibrio con el sodio.", "Interfiere en la señalización nerviosa al disminuir la excitabilidad neuronal."]
    },
    {
      "teoria": true,
      "resposta": 1,
      "title": "¿Cuál es la importancia del cloruro en el estómago?",
      "content": ["Actúa únicamente en la formación de huesos y dientes.", "Forma parte del ácido clorhídrico, que inicia el proceso digestivo y activa enzimas digestivas.", "Solo regula el equilibrio hídrico en el plasma sanguíneo."]
    },
    {
      "teoria": true,
      "resposta": 0,
      "title": "¿Qué alimentos son buenas fuentes de calcio?",
      "content": ["Productos lácteos, vegetales de hojas verdes, frutos secos y productos fortificados.", "Alimentos procesados y azucarados.", "Carnes rojas, pescados y mariscos."]
    },
    {
      "teoria": true,
      "resposta": 2,
      "title": "¿Qué efectos puede tener la deficiencia de magnesio en la salud?",
      "content": ["No tiene efectos significativos en la salud general.", "Solo afecta la digestión y absorción de nutrientes.", "Puede causar calambres musculares, debilidad, arritmias cardíacas y osteoporosis."]
    },
    {
      "teoria": true,
      "resposta": 0,
      "title": "¿Cómo afecta un exceso de sodio en la dieta?",
      "content": ["Conduce a la hipertensión y aumenta el riesgo de enfermedades cardiovasculares.", "No tiene impacto en la salud cardiovascular.", "Disminuye el riesgo de enfermedades cardíacas."]
    },
    {
      "teoria": true,
      "resposta": 1,
      "title": "¿Qué alimentos son ricos en potasio?",
      "content": ["Alimentos procesados y azucarados.", "Plátanos, naranjas, espinacas, patatas, aguacates y pescado.", "Carnes rojas y productos lácteos."]
    },
    {
      "teoria": true,
      "resposta": 0,
      "title": "¿Qué función tiene el cloruro en el equilibrio de líquidos corporales?",
      "content": ["Junto con el sodio, mantiene el equilibrio de fluidos en el cuerpo y regula la presión osmótica.", "Regula únicamente el transporte de nutrientes.", "Solo actúa en el proceso digestivo."]
    },
    {
      "teoria": true,
      "resposta": 1,
      "title": "¿Cuál es el efecto de una deficiencia de potasio en el cuerpo?",
      "content": ["No tiene efectos significativos sobre la salud.", "Puede causar problemas musculares y cardíacos, incluyendo calambres y arritmias.", "Solo afecta la absorción de nutrientes."]
    },
    {
      "teoria": true,
      "resposta": 0,
      "title": "¿Qué papel juega el magnesio en la síntesis del ARN?",
      "content": ["No tiene impacto en la síntesis de ARN.", "Es un cofactor esencial para la síntesis del ARN y otras funciones enzimáticas.", "Solo participa en la formación de huesos."]
    },
    {
      "teoria": true,
      "resposta": 2,
      "title": "¿Cómo contribuye el sodio al transporte de nutrientes en el intestino delgado?",
      "content": ["Solo regula el equilibrio de líquidos en el cuerpo.", "No tiene un rol significativo en el transporte de nutrientes.", "Participa en la absorción de glucosa, aminoácidos y otros nutrientes."]
    },
    {
      "teoria": true,
      "resposta": 0,
      "title": "¿Cómo afecta la ingesta de sodio a la homeostasis del agua en el cuerpo?",
      "content": ["Regula el equilibrio hídrico y la presión osmótica dentro y fuera de las células.", "Solo afecta la digestión.", "No tiene impacto en la homeostasis del agua."]
    },
    {
      "teoria": true,
      "resposta": 1,
      "title": "¿Qué alimentos pueden contribuir a un aumento en la ingesta de cloruro?",
      "content": ["Frutas frescas y vegetales de hojas verdes.", "Sal de mesa y alimentos procesados.", "Cereales integrales y legumbres."]
    }]},
    { id: 3, number: '3', exercicis:[{
      "teoria": true,
      "resposta": 1,
      "title": "¿Qué tipo de biomoléculas se forman a partir de átomos del mismo elemento químico?",
      "content": ["Compuestos inorgánicos", "Principios inmediatos simples", "Compuestos orgánicos"]
    },
    {
      "teoria": true,
      "resposta": 0,
      "title": "¿Qué función tiene el oxígeno molecular (O2) en la materia viva?",
      "content": ["Es necesario para la respiración aeróbica en células animales y vegetales.", "Es utilizado principalmente para la fotosíntesis.", "Es un gas inerte que no participa en procesos bioquímicos."]
    },
    {
      "teoria": true,
      "resposta": 2,
      "title": "¿Cómo pueden los vegetales aprovechar el nitrógeno molecular (N2)?",
      "content": ["Lo absorben directamente del aire.", "Mediante bacterias simbióticas en sus raíces.", "A través de la fotosíntesis."]
    },
    {
      "teoria": true,
      "resposta": 1,
      "title": "¿Qué tipo de principios inmediatos están formados por átomos de diferentes elementos?",
      "content": ["Inorgánicos", "Orgánicos", "Simples"]
    },
    {
      "teoria": true,
      "resposta": 0,
      "title": "¿Cuál es un ejemplo de un principio inmediato inorgánico?",
      "content": ["Agua", "Glúcidos", "Proteínas"]
    },
    {
      "teoria": true,
      "resposta": 2,
      "title": "¿Qué biomoléculas están formadas principalmente por carbono e hidrógeno?",
      "content": ["Orgánicos", "Inorgánicos", "Simples"]
    },
    {
      "teoria": true,
      "resposta": 0,
      "title": "¿Qué función cumplen los glúcidos y lípidos en la materia viva?",
      "content": ["Función energética", "Función estructural", "Función biocatalizadora"]
    },
    {
      "teoria": true,
      "resposta": 1,
      "title": "¿Qué función tienen las proteínas enzimáticas?",
      "content": ["Función biocatalizadora", "Función estructural", "Función energética"]
    },
    {
      "teoria": true,
      "resposta": 2,
      "title": "¿Qué tipo de biomoléculas se encuentran en las membranas plasmáticas?",
      "content": ["Lípidos", "Sales minerales", "Glúcidos"]
    },
    {
      "teoria": true,
      "resposta": 0,
      "title": "¿Cómo se separan los principios inmediatos mediante filtración?",
      "content": ["Utilizando un filtro que separa sólidos de líquidos.", "Mediante la evaporación de líquidos.", "Utilizando la centrifugación para separar componentes según su densidad."]
    },
    {
      "teoria": true,
      "resposta": 1,
      "title": "¿Qué propiedades tienen las soluciones verdaderas?",
      "content": ["Las partículas están completamente disueltas y no se ven a simple vista.", "Las partículas son visibles con el microscopio.", "Las partículas se separan rápidamente al reposar."]
    },
    {
      "teoria": true,
      "resposta": 2,
      "title": "¿Qué caracteriza a las dispersiones coloidales?",
      "content": ["Las partículas están dispersas y no se asientan rápidamente.", "Las partículas se separan inmediatamente al reposar.", "Son completamente transparentes y las partículas se disuelven."]
    },
    {
      "teoria": true,
      "resposta": 0,
      "title": "¿Qué tipo de biomoléculas son los glúcidos y lípidos?",
      "content": ["Orgánicos", "Inorgánicos", "Simples"]
    },
    {
      "teoria": true,
      "resposta": 1,
      "title": "¿Qué método se utiliza para separar las biomoléculas mediante centrifugación?",
      "content": ["Separación por densidad mediante rotación rápida.", "Filtración para eliminar sólidos.", "Cristalización para obtener sólidos puros."]
    },
    {
      "teoria": true,
      "resposta": 0,
      "title": "¿Cuál de los siguientes es un principio inmediato simple?",
      "content": ["Oxígeno molecular (O2)", "Proteínas", "Sales minerales"]
    },
    {
      "teoria": true,
      "resposta": 1,
      "title": "¿Qué tipo de biomoléculas se forman a partir de átomos del mismo elemento químico?",
      "content": ["Compuestos inorgánicos", "Principios inmediatos simples", "Compuestos orgánicos"]
    },
    {
      "teoria": true,
      "resposta": 0,
      "title": "¿Qué función tiene el oxígeno molecular (O2) en la materia viva?",
      "content": ["Es necesario para la respiración aeróbica en células animales y vegetales.", "Es utilizado principalmente para la fotosíntesis.", "Es un gas inerte que no participa en procesos bioquímicos."]
    },
    {
      "teoria": true,
      "resposta": 2,
      "title": "¿Cómo pueden los vegetales aprovechar el nitrógeno molecular (N2)?",
      "content": ["Lo absorben directamente del aire.", "Mediante bacterias simbióticas en sus raíces.", "A través de la fotosíntesis."]
    },
    {
      "teoria": true,
      "resposta": 1,
      "title": "¿Qué tipo de principios inmediatos están formados por átomos de diferentes elementos?",
      "content": ["Inorgánicos", "Orgánicos", "Simples"]
    },
    {
      "teoria": true,
      "resposta": 0,
      "title": "¿Cuál es un ejemplo de un principio inmediato inorgánico?",
      "content": ["Agua", "Glúcidos", "Proteínas"]
    },
    {
      "teoria": true,
      "resposta": 2,
      "title": "¿Qué biomoléculas están formadas principalmente por carbono e hidrógeno?",
      "content": ["Orgánicos", "Inorgánicos", "Simples"]
    },
    {
      "teoria": true,
      "resposta": 0,
      "title": "¿Qué función cumplen los glúcidos y lípidos en la materia viva?",
      "content": ["Función energética", "Función estructural", "Función biocatalizadora"]
    },
    {
      "teoria": true,
      "resposta": 1,
      "title": "¿Qué función tienen las proteínas enzimáticas?",
      "content": ["Función biocatalizadora", "Función estructural", "Función energética"]
    },
    {
      "teoria": true,
      "resposta": 2,
      "title": "¿Qué tipo de biomoléculas se encuentran en las membranas plasmáticas?",
      "content": ["Lípidos", "Sales minerales", "Glúcidos"]
    },
    {
      "teoria": true,
      "resposta": 0,
      "title": "¿Cómo se separan los principios inmediatos mediante filtración?",
      "content": ["Utilizando un filtro que separa sólidos de líquidos.", "Mediante la evaporación de líquidos.", "Utilizando la centrifugación para separar componentes según su densidad."]
    },
    {
      "teoria": true,
      "resposta": 1,
      "title": "¿Qué propiedades tienen las soluciones verdaderas?",
      "content": ["Las partículas están completamente disueltas y no se ven a simple vista.", "Las partículas son visibles con el microscopio.", "Las partículas se separan rápidamente al reposar."]
    },
    {
      "teoria": true,
      "resposta": 2,
      "title": "¿Qué caracteriza a las dispersiones coloidales?",
      "content": ["Las partículas están dispersas y no se asientan rápidamente.", "Las partículas se separan inmediatamente al reposar.", "Son completamente transparentes y las partículas se disuelven."]
    },
    {
      "teoria": true,
      "resposta": 0,
      "title": "¿Qué tipo de biomoléculas son los glúcidos y lípidos?",
      "content": ["Orgánicos", "Inorgánicos", "Simples"]
    },
    {
      "teoria": true,
      "resposta": 1,
      "title": "¿Qué método se utiliza para separar las biomoléculas mediante centrifugación?",
      "content": ["Separación por densidad mediante rotación rápida.", "Filtración para eliminar sólidos.", "Cristalización para obtener sólidos puros."]
    },
    {
      "teoria": true,
      "resposta": 0,
      "title": "¿Cuál de los siguientes es un principio inmediato simple?",
      "content": ["Oxígeno molecular (O2)", "Proteínas", "Sales minerales"]
    }] },
    { id: 4, number: '4', exercicis:[]},
    { id: 5, number: '5' },
  
  ];
  const lessons2 = [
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
    { id: 5, number: 'Lesson 5' },
    { id: 6, number: 'Lesson 6' }
  ];
 
export default function inicidiet(){
  
    
    return ( <View style={styles.container}>
         <ScrollView>
        <LanguageLearnerApp coursename={"Self Improvement Journey"} anterior={0}titol ={"1.Agua y sales minerales"} lessons1={lessons1a1} estica={"/courses/Diet/apart1/"} />
        <LanguageLearnerApp  lessons1={lessons2}  anterior={6}titol={""} estica={"/courses/Diet/apart2/"} />
        </ScrollView>
      </View>)
}

const styles = StyleSheet.create({
    container: {
      flex: 1,

      overflow:'hidden',

      backgroundColor: '#f0f0f0',
    },
  
 
  });
 
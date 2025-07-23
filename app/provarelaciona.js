import MatchColumns from './Cybercomponents/FillInTheBlank.jsx';

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
const provaObjecte = {
  title: "Match the two columns",
  resposta1: "Ingeniero",
  resposta2: "Programador",
  resposta3: "Desarrollador",
  resposta4: "Ingeniero de software",
  comprovacio:"1234",
};
export default function MyComponent() {
  return (
    <View style={styles.container}>
        <MatchColumns informacioPregunta={provaObjecte} />
        
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
     width: '100%',
    height: '100%',
  },
  text: {
    fontSize: 16,
    color: '#333',
  },
});

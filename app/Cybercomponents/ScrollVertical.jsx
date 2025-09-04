import React, { useRef, useState, useCallback } from 'react';
import { FlatList, View, Text, Dimensions, TouchableOpacity } from 'react-native';
function IntroScreen({ position, title }) { /* ... */ return <View><Text>{title} {position}</Text></View>; }
function QuizScreen({ position, questionId }) { /* ... */ return <View><Text>Q{questionId} {position}</Text></View>; }
function ResultScreen({ position, score }) { /* ... */ return <View><Text>Score {score} {position}</Text></View>; }

const { height: H } = Dimensions.get('window');
const data = Array.from({ length: 5 }, (_, i) => ({ id: String(i), title: `Página ${i + 1}` }));

export default function VerticalCarousel() {
  const listRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Estado que gobierna el bloqueo del scroll táctil
  const [isScrollEnabled, setIsScrollEnabled] = useState(true);

  // Funciones para bloquear/desbloquear
  const lockScroll   = () => setIsScrollEnabled(false);
  const unlockScroll = () => setIsScrollEnabled(true);
  const toggleScroll = () => setIsScrollEnabled(s => !s);

  // Tu posición semántica 1 / 0 / -1
  const getPos = useCallback(
    (i) => (i < currentIndex ? 1 : i === currentIndex ? 0 : -1),
    [currentIndex]
  );

  // Ir a un índice concreto (puedes llamar desde cualquier parte)
  const goTo = useCallback((index) => {
    if (!listRef.current) return;
    const clamped = Math.max(0, Math.min(index, data.length - 1));

    // Bloquea el gesto mientras haces el scroll programático
    lockScroll();

    listRef.current.scrollToIndex({ index: clamped, animated: true });
    setCurrentIndex(clamped);

    // Rehabilita el gesto al finalizar el movimiento
    // (onMomentumScrollEnd suele disparar tras un scroll animado)
    // Como respaldo, podrías usar un setTimeout si en tu dispositivo no se dispara.
  }, []);

  const next = () => goTo(currentIndex + 1);
  const prev = () => goTo(currentIndex - 1);

  return (
    <View style={{ flex: 1 }}>
      <FlatList
        ref={listRef}
        data={data}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <Page title={item.title} position={getPos(index)} />
        )}
        pagingEnabled
        showsVerticalScrollIndicator={false}
        snapToInterval={H}
        decelerationRate="fast"
        getItemLayout={(_, index) => ({ length: H, offset: H * index, index })}

        // 👇 Aquí bloqueas/desbloqueas el scroll táctil
        scrollEnabled={isScrollEnabled}

        // Cuando termina el movimiento, volvemos a permitir el gesto
        onMomentumScrollEnd={() => unlockScroll()}
      />

      <View style={{ position: 'absolute', bottom: 40, left: 20, right: 20, flexDirection: 'row', justifyContent: 'space-between' }}>
        <TouchableOpacity onPress={prev} style={{ padding: 12 }}>
          <Text>⬆️ Prev</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={toggleScroll} style={{ padding: 12 }}>
          <Text>{isScrollEnabled ? 'Bloquear scroll' : 'Desbloquear scroll'}</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={next} style={{ padding: 12 }}>
          <Text>⬇️ Next</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

function Page({ title, position }) {
  const { height: H } = Dimensions.get('window');
  const opacity = position === 0 ? 1 : 0.4;
  return (
    <View style={{ height: H, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: 28, fontWeight: '600', opacity }}>{title}</Text>
      <Text style={{ marginTop: 8 }}>posición: {position}</Text>
    </View>
  );
}

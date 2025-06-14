// useOpacityAnimation.js
import { useRef, useEffect } from 'react';
import { Animated } from 'react-native';

const useOpacityAnimation = () => {
  const opacityAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animation = Animated.timing(opacityAnim, {
      toValue: 1,
      duration: 1500,
      useNativeDriver: true, // Cambia a true si la propiedad es compatible
    });

    const reverseAnimation = Animated.timing(opacityAnim, {
      toValue: 0,
      duration: 1500,
      useNativeDriver: true,
    });

    Animated.loop(Animated.sequence([animation, reverseAnimation])).start();
  }, [opacityAnim]);

  return opacityAnim;
};

export default useOpacityAnimation;

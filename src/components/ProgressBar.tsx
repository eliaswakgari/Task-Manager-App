import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated, Text } from 'react-native';

type Props = { progress: number }; // 0-100

export default function ProgressBar({ progress }: Props) {
  const widthAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(widthAnim, {
      toValue: progress,
      duration: 400,
      useNativeDriver: false,
    }).start();
  }, [progress]);

  return (
    <View style={styles.container}>
      <View style={styles.bgBar} />
      <Animated.View
        style={[
          styles.fgBar,
          {
            width: widthAnim.interpolate({
              inputRange: [0, 100],
              outputRange: ['0%', '100%'],
            }),
          },
        ]}
      />
      <Text style={styles.label}>{Math.round(progress)}% Completed</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginVertical: 12 },
  bgBar: {
    height: 12,
    backgroundColor: '#e0e0e0',
    borderRadius: 6,
    overflow: 'hidden',
  },
  fgBar: {
    height: 12,
    backgroundColor: '#4CAF50',
    borderRadius: 6,
    position: 'absolute',
    left: 0,
    top: 0,
  },
  label: { marginTop: 4, fontSize: 12, color: '#555', fontWeight: '500' },
});

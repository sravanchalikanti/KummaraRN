import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Onboarding as OnboardingStore } from '../storage/kv';

const stories = [
  {
    title: 'Kummara Community',
    caption: 'Celebrating the potter families of South India — their skill, identity, and legacy.',
  },
  {
    title: 'Artisans & Craft',
    caption: 'Discover artisans, workshops, and techniques. Showcase creations and tools of the trade.',
  },
  {
    title: 'Heritage & Culture',
    caption: 'Explore traditions, stories, and festivals that have shaped generations of Kummara.',
  },
  {
    title: 'Learn & Future',
    caption: 'Find apprenticeships, connect with mentors, and unlock new opportunities for the next generation.',
  },
];

const OnboardingScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const [index, setIndex] = useState(0);

  const isLast = index === stories.length - 1;
  const next = async () => {
    if (isLast) {
      await OnboardingStore.setCompleted();
      navigation.replace('Home');
    } else {
      setIndex((i) => i + 1);
    }
  };

  const s = stories[index];

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={async () => { await OnboardingStore.setCompleted(); navigation.replace('Home'); }} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
          <Text style={styles.skip}>Skip</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>{s.title}</Text>
        <Text style={styles.caption}>{s.caption}</Text>
      </View>

      <View style={styles.footer}>
        <View style={styles.dots}>
          {stories.map((_, i) => (
            <View key={i} style={[styles.dot, i === index && styles.dotActive]} />
          ))}
        </View>
        <TouchableOpacity style={styles.nextBtn} onPress={next}>
          <Text style={styles.nextText}>{isLast ? 'Start' : '➜'}</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#1b120a',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 8,
    alignItems: 'flex-end',
  },
  skip: {
    color: '#c8b8a8',
    fontSize: 16,
    fontWeight: '600',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  title: {
    color: '#f5eee7',
    fontSize: 28,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 8,
  },
  caption: {
    color: '#d9c8b7',
    fontSize: 16,
    textAlign: 'center',
  },
  footer: {
    paddingHorizontal: 20,
    paddingBottom: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  dots: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#5b4636',
  },
  dotActive: {
    backgroundColor: '#C66A39',
  },
  nextBtn: {
    backgroundColor: '#C66A39',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
  },
  nextText: {
    color: '#1b120a',
    fontSize: 16,
    fontWeight: '700',
  },
});

export default OnboardingScreen;

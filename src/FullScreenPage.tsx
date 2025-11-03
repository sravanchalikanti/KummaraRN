import React from 'react';
import { View, Text, StatusBar, StyleSheet, useWindowDimensions, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const FullScreenPage = () => {
  const { width, height } = useWindowDimensions();
  const isTablet = Platform.OS === 'ios' && Platform.isPad; // Detect iPad or large tablet
  

  return (
    <SafeAreaView style={styles.safeArea} edges={[]}>
      {/* Hide the status bar */}
      <StatusBar hidden={true} />

      <View style={[styles.container, isTablet && styles.tabletContainer]}>
        <Text style={[styles.title, isTablet && styles.tabletTitle]}>
          Fullscreen iPad Example
        </Text>
        <Text style={[styles.subtitle, isTablet && styles.tabletSubtitle]}>
          This screen uses the entire display area.
        </Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#345455', // dark background for full effect
  },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabletContainer: {
    paddingHorizontal: 80,
  },
  title: {
    fontSize: 24,
    color: '#fff',
    fontWeight: 'bold',
  },
  tabletTitle: {
    fontSize: 36,
  },
  subtitle: {
    fontSize: 16,
    color: '#aaa',
    marginTop: 10,
  },
  tabletSubtitle: {
    fontSize: 22,
  },
});

export default FullScreenPage;
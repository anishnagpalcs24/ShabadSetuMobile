import React from 'react';
import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import {
  DarkTheme,
  DefaultTheme,
  NavigationContainer,
} from '@react-navigation/native';
import {
  UserPreferencesProvider,
  useUserPreferences,
} from './src/context/UserPreferencesContext';
import { ReaderProvider } from './src/context/ReaderContext';
import { AudioPlayerProvider } from './src/context/AudioPlayerContext';
import { AppNavigator } from './src/navigation/AppNavigator';

const ShabadSetuShell = () => {
  const { isDark, amritvelaMode, colors } = useUserPreferences();

  const navTheme = {
    ...(isDark ? DarkTheme : DefaultTheme),
    colors: {
      ...(isDark ? DarkTheme.colors : DefaultTheme.colors),
      primary: colors.primary,
      background: colors.background,
      card: colors.surface,
      text: colors.text,
      border: colors.border,
      notification: colors.accent,
    },
  };

  return (
    <>
      <StatusBar
        barStyle={isDark || amritvelaMode ? 'light-content' : 'dark-content'}
        backgroundColor={colors.surface}
      />
      <NavigationContainer theme={navTheme}>
        <AppNavigator />
      </NavigationContainer>
    </>
  );
};

const App = () => {
  return (
    <SafeAreaProvider>
      <UserPreferencesProvider>
        <ReaderProvider>
          <AudioPlayerProvider>
            <ShabadSetuShell />
          </AudioPlayerProvider>
        </ReaderProvider>
      </UserPreferencesProvider>
    </SafeAreaProvider>
  );
};

export default App;

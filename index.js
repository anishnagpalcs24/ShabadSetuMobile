/**
 * @format
 */

import { AppRegistry } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import notifee, { EventType } from '@notifee/react-native';
import App from './App';
import { name as appName } from './app.json';
import {
  DEFAULT_PREFS,
  PREFERENCES_STORAGE_KEY,
} from './src/context/UserPreferencesContext';

notifee.onBackgroundEvent(async ({ type, detail }) => {
  if (
    (type !== EventType.DELIVERED && type !== EventType.PRESS) ||
    detail.notification?.data?.activateAmritvela !== 'true'
  ) {
    return;
  }

  const saved = await AsyncStorage.getItem(PREFERENCES_STORAGE_KEY);
  const preferences = saved
    ? { ...DEFAULT_PREFS, ...JSON.parse(saved) }
    : { ...DEFAULT_PREFS };
  await AsyncStorage.setItem(
    PREFERENCES_STORAGE_KEY,
    JSON.stringify({ ...preferences, amritvelaMode: true }),
  );
});

AppRegistry.registerComponent(appName, () => App);

import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  BottomTabBar,
  createBottomTabNavigator,
} from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useUserPreferences } from '../context/UserPreferencesContext';
import { HomeScreen } from '../screens/HomeScreen';
import { ReaderScreen } from '../screens/ReaderScreen';
import { SearchScreen } from '../screens/SearchScreen';
import { NitnemScreen } from '../screens/NitnemScreen';
import { SundarGutkaScreen } from '../screens/SundarGutkaScreen';
import { BaniReaderScreen } from '../screens/BaniReaderScreen';
import { AudioLibraryScreen } from '../screens/AudioLibraryScreen';
import { AudioPlayerScreen } from '../screens/AudioPlayerScreen';
import { LibraryScreen } from '../screens/LibraryScreen';
import { SettingsScreen } from '../screens/SettingsScreen';
import { ProgressScreen } from '../screens/ProgressScreen';
import { ReportBugScreen } from '../screens/ReportBugScreen';
import { AboutScreen } from '../screens/AboutScreen';
import { HukamnamaScreen } from '../screens/HukamnamaScreen';
import { SpiritualRoutineScreen } from '../screens/SpiritualRoutineScreen';
import { SimranCounterScreen } from '../screens/SimranCounterScreen';
import { MiniPlayer } from '../components/MiniPlayer';
import {
  IconBookOpen,
  IconHeadphones,
  IconHome,
  IconLayers,
  IconSearch,
} from '../components/Icons';
import { FONTS } from '../theme/tokens';

const Tab = createBottomTabNavigator();
const RootStack = createNativeStackNavigator();
const NitnemStack = createNativeStackNavigator();
const SundarGutkaStack = createNativeStackNavigator();
const AudioStack = createNativeStackNavigator();

const getLeafRouteName = (state) => {
  if (!state || !state.routes || state.index === undefined) return '';
  const activeRoute = state.routes[state.index];
  if (activeRoute?.state) {
    return getLeafRouteName(activeRoute.state);
  }
  return activeRoute?.name || '';
};

const NitnemNavigator = () => (
  <NitnemStack.Navigator screenOptions={{ headerShown: false }}>
    <NitnemStack.Screen name="Nitnem" component={NitnemScreen} />
    <NitnemStack.Screen name="BaniReader" component={BaniReaderScreen} />
  </NitnemStack.Navigator>
);

const SundarGutkaNavigator = () => (
  <SundarGutkaStack.Navigator screenOptions={{ headerShown: false }}>
    <SundarGutkaStack.Screen name="SundarGutka" component={SundarGutkaScreen} />
    <SundarGutkaStack.Screen
      name="BaniReader"
      component={BaniReaderScreen}
      initialParams={{ fromSundarGutka: true }}
    />
  </SundarGutkaStack.Navigator>
);

const AudioNavigator = () => (
  <AudioStack.Navigator screenOptions={{ headerShown: false }}>
    <AudioStack.Screen name="AudioLibrary" component={AudioLibraryScreen} />
    <AudioStack.Screen name="AudioPlayer" component={AudioPlayerScreen} />
  </AudioStack.Navigator>
);

const CustomTabBarWithMiniPlayer = (props) => {
  const leafName = getLeafRouteName(props.state);
  return (
    <View>
      <MiniPlayer
        currentRouteName={leafName}
        onOpenFullPlayer={(slug) =>
          props.navigation.navigate('AudioTab', {
            screen: 'AudioPlayer',
            params: { slug },
          })
        }
      />
      <BottomTabBar {...props} />
    </View>
  );
};

const renderTabBar = (tabProps) => <CustomTabBarWithMiniPlayer {...tabProps} />;

const TabIconWrapper = ({ focused, accentColor, children }) => (
  <View
    style={[
      styles.iconWrap,
      focused && {
        backgroundColor: accentColor,
      },
    ]}
  >
    {children}
  </View>
);

const renderTabLabel =
  (label) =>
  ({ focused, color }) =>
    (
      <Text
        numberOfLines={1}
        adjustsFontSizeToFit
        minimumFontScale={0.75}
        allowFontScaling={false}
        style={[
          styles.tabLabel,
          {
            color,
            fontFamily: focused ? FONTS.uiBold : FONTS.uiMedium,
          },
        ]}
      >
        {label}
      </Text>
    );

const renderHomeIcon =
  (accentSoft) =>
  ({ focused, color }) =>
    (
      <TabIconWrapper focused={focused} accentColor={accentSoft}>
        <IconHome size={19} color={color} />
      </TabIconWrapper>
    );
const renderReaderIcon =
  (accentSoft) =>
  ({ focused, color }) =>
    (
      <TabIconWrapper focused={focused} accentColor={accentSoft}>
        <IconBookOpen size={19} color={color} />
      </TabIconWrapper>
    );
const renderSearchIcon =
  (accentSoft) =>
  ({ focused, color }) =>
    (
      <TabIconWrapper focused={focused} accentColor={accentSoft}>
        <IconSearch size={19} color={color} />
      </TabIconWrapper>
    );
const renderSundarGutkaIcon =
  (accentSoft) =>
  ({ focused, color }) =>
    (
      <TabIconWrapper focused={focused} accentColor={accentSoft}>
        <IconLayers size={19} color={color} />
      </TabIconWrapper>
    );
const renderAudioIcon =
  (accentSoft) =>
  ({ focused, color }) =>
    (
      <TabIconWrapper focused={focused} accentColor={accentSoft}>
        <IconHeadphones size={19} color={color} />
      </TabIconWrapper>
    );

const MainTabNavigator = () => {
  const { colors, isDark, amritvelaMode } = useUserPreferences();
  const insets = useSafeAreaInsets();
  const pillBg = amritvelaMode
    ? colors.accentSoft
    : isDark
    ? colors.accentSoft
    : 'rgba(36, 72, 61, 0.10)';

  return (
    <Tab.Navigator
      backBehavior="history"
      tabBar={renderTabBar}
      screenOptions={{
        headerShown: false,
        tabBarAllowFontScaling: false,
        tabBarActiveTintColor: isDark ? colors.accent : colors.primary,
        tabBarInactiveTintColor: colors.muted,
        tabBarItemStyle: styles.tabItem,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
          borderTopWidth: StyleSheet.hairlineWidth,
          height: 60 + insets.bottom,
          paddingBottom: Math.max(8, insets.bottom),
          paddingTop: 5,
          paddingHorizontal: 2,
        },
      }}
    >
      <Tab.Screen
        name="HomeTab"
        component={HomeScreen}
        options={{
          tabBarLabel: renderTabLabel('Home'),
          tabBarIcon: renderHomeIcon(pillBg),
        }}
      />
      <Tab.Screen
        name="ReaderTab"
        component={ReaderScreen}
        options={{
          tabBarLabel: renderTabLabel('Gurbani'),
          tabBarIcon: renderReaderIcon(pillBg),
        }}
      />
      <Tab.Screen
        name="SearchTab"
        component={SearchScreen}
        options={{
          tabBarLabel: renderTabLabel('Search'),
          tabBarIcon: renderSearchIcon(pillBg),
        }}
      />
      <Tab.Screen
        name="SundarGutkaTab"
        component={SundarGutkaNavigator}
        options={{
          tabBarLabel: renderTabLabel('Sundar Gutka'),
          tabBarIcon: renderSundarGutkaIcon(pillBg),
        }}
      />
      <Tab.Screen
        name="AudioTab"
        component={AudioNavigator}
        options={{
          tabBarLabel: renderTabLabel('Audio'),
          tabBarIcon: renderAudioIcon(pillBg),
        }}
      />
    </Tab.Navigator>
  );
};

export const AppNavigator = () => {
  const { colors } = useUserPreferences();

  return (
    <RootStack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: colors.surface,
        },
        headerTintColor: colors.primary,
        headerTitleStyle: {
          fontFamily: FONTS.editorialSemiBold,
          color: colors.text,
          fontSize: 18,
        },
        headerShadowVisible: false,
        contentStyle: {
          backgroundColor: colors.background,
        },
      }}
    >
      <RootStack.Screen
        name="MainTabs"
        component={MainTabNavigator}
        options={{ headerShown: false }}
      />
      <RootStack.Screen
        name="Library"
        component={LibraryScreen}
        options={{ title: 'My Library' }}
      />
      <RootStack.Screen
        name="Progress"
        component={ProgressScreen}
        options={{ title: 'Sehaj Paath Tracker' }}
      />
      <RootStack.Screen
        name="Settings"
        component={SettingsScreen}
        options={{ title: 'Settings' }}
      />
      <RootStack.Screen
        name="ReportBug"
        component={ReportBugScreen}
        options={{ title: 'Report a Bug' }}
      />
      <RootStack.Screen
        name="About"
        component={AboutScreen}
        options={{ title: 'About ShabadSetu' }}
      />
      <RootStack.Screen
        name="Nitnem"
        component={NitnemNavigator}
        options={{ title: 'Daily Nitnem', headerShown: false }}
      />
      <RootStack.Screen
        name="Hukamnama"
        component={HukamnamaScreen}
        options={{ title: 'Daily Hukamnama' }}
      />
      <RootStack.Screen
        name="SpiritualRoutine"
        component={SpiritualRoutineScreen}
        options={{ title: 'Daily Spiritual Routine' }}
      />
      <RootStack.Screen
        name="SimranCounter"
        component={SimranCounterScreen}
        options={{ title: 'Waheguru Simran' }}
      />
    </RootStack.Navigator>
  );
};

const styles = StyleSheet.create({
  tabItem: {
    paddingHorizontal: 1,
  },
  iconWrap: {
    width: 34,
    height: 26,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabLabel: {
    fontSize: 10,
    lineHeight: 13,
    marginTop: 2,
    textAlign: 'center',
  },
});

export default AppNavigator;

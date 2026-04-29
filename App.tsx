import {
  DMSans_400Regular,
  DMSans_500Medium,
  DMSans_600SemiBold,
  DMSans_700Bold,
  useFonts,
} from '@expo-google-fonts/dm-sans';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useRef, useState } from 'react';
import { Animated, Easing, StyleSheet, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import FloatingBottomNav, { TabKey } from './components/FloatingBottomNav';
import { TabNavigationContext } from './context/TabNavigationContext';
import { theme } from './theme/theme';
import HomeScreen from './screens/HomeScreen';
import WorkoutsScreen from './screens/WorkoutsScreen';
import ProgressScreen from './screens/ProgressScreen';

const SCREENS: Record<TabKey, React.ComponentType> = {
  home: HomeScreen,
  workouts: WorkoutsScreen,
  progress: ProgressScreen,
};

/** Tab order: moving right in the bar = “forward” (incoming screen from the right) */
const TAB_ORDER: TabKey[] = ['home', 'workouts', 'progress'];

function tabIndex(key: TabKey): number {
  return TAB_ORDER.indexOf(key);
}

const EXIT_MS = 140;
const ENTER_MS = 220;
const SLIDE = 32;

function AppShell() {
  const [active, setActive] = useState<TabKey>('home');
  const [displayedTab, setDisplayedTab] = useState<TabKey>('home');
  const opacity = useRef(new Animated.Value(1)).current;
  const translateX = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (active === displayedTab) {
      return;
    }

    let cancelled = false;

    const forward = tabIndex(active) > tabIndex(displayedTab);
    const exitX = forward ? -SLIDE : SLIDE;
    const enterFromX = forward ? SLIDE : -SLIDE;

    opacity.stopAnimation();
    translateX.stopAnimation();

    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 0,
        duration: EXIT_MS,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(translateX, {
        toValue: exitX,
        duration: EXIT_MS,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start(({ finished }) => {
      if (!finished || cancelled) {
        return;
      }
      setDisplayedTab(active);
      translateX.setValue(enterFromX);
      opacity.setValue(0);
      Animated.parallel([
        Animated.timing(opacity, {
          toValue: 1,
          duration: ENTER_MS,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.timing(translateX, {
          toValue: 0,
          duration: ENTER_MS,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
      ]).start();
    });

    return () => {
      cancelled = true;
    };
  }, [active, displayedTab]);

  const ActiveScreen = SCREENS[displayedTab];

  return (
    <SafeAreaView edges={['top']} style={styles.safe}>
      <TabNavigationContext.Provider value={{ setActiveTab: setActive }}>
        <Animated.View
          style={[
            styles.content,
            {
              opacity,
              transform: [{ translateX }],
            },
          ]}
        >
          <ActiveScreen />
        </Animated.View>
      </TabNavigationContext.Provider>
      <FloatingBottomNav activeKey={active} onChange={setActive} />
      <StatusBar style="dark" />
    </SafeAreaView>
  );
}

export default function App() {
  const [fontsLoaded] = useFonts({
    DMSans_400Regular,
    DMSans_500Medium,
    DMSans_600SemiBold,
    DMSans_700Bold,
  });

  if (!fontsLoaded) {
    return (
      <SafeAreaProvider>
        <View style={{ flex: 1, backgroundColor: theme.colors.background }} />
      </SafeAreaProvider>
    );
  }

  return (
    <SafeAreaProvider>
      <AppShell />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  content: {
    flex: 1,
  },
});

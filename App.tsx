import React from 'react';
import {
  View,
  Text,
  Button,
  StyleSheet,
  StatusBar,
  useColorScheme,
} from 'react-native';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import { NativeModules } from 'react-native';

const { EforMeModule } = NativeModules;

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <MainScreen />
    </SafeAreaProvider>
  );
}

function MainScreen() {
  const insets = useSafeAreaInsets();

  const handleLaunchEforMe = () => {
    if (EforMeModule) {
      EforMeModule.launchEForme();
    } else {
      console.warn('EforMeModule.launchEforMe is not available');
    }
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <Text style={styles.title}>ICP App</Text>

      <View style={styles.buttonContainer}>
        <Button title="EV Hub" onPress={handleLaunchEforMe} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',      // Center horizontally
    justifyContent: 'center',  // Center vertically
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 24,
    color: '#000',
  },
  buttonContainer: {
    width: '60%',
  },
});

export default App;

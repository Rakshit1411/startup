import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { PaperProvider, MD3DarkTheme, MD3LightTheme } from 'react-native-paper';
import { useColorScheme, View, ActivityIndicator, StyleSheet, AppState } from 'react-native';
import AuthNavigator from './src/navigation/AuthNavigator';
import MainNavigator from './src/navigation/MainNavigator';
import AuthService from './src/services/AuthService';
import { AuthState } from './src/types';

// Custom theme colors for the app
const lightTheme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: '#6200ee',
    secondary: '#03dac6',
    error: '#b00020',
  },
};

const darkTheme = {
  ...MD3DarkTheme,
  colors: {
    ...MD3DarkTheme.colors,
    primary: '#bb86fc',
    secondary: '#03dac6',
    error: '#cf6679',
  },
};

const App: React.FC = () => {
  const colorScheme = useColorScheme();
  const [authState, setAuthState] = useState<AuthState | null>(null);
  const [loading, setLoading] = useState(true);

  // Check authentication status on app load
  useEffect(() => {
    checkAuthStatus();

    // Poll auth state every 2 seconds to catch changes
    const interval = setInterval(() => {
      checkAuthStatus();
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const checkAuthStatus = async () => {
    try {
      const state = await AuthService.getAuthState();
      console.log('[APP] Auth state check:', state.isAuthenticated);
      setAuthState(state);
      setLoading(false);
    } catch (error) {
      console.error('[APP] Error checking auth status:', error);
      setAuthState({ isAuthenticated: false, user: null, sessionToken: null });
      setLoading(false);
    }
  };

  // Show loading screen while checking auth
  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#6200ee" />
      </View>
    );
  }

  const theme = colorScheme === 'dark' ? darkTheme : lightTheme;

  console.log('[APP] Rendering with auth state:', authState?.isAuthenticated);

  return (
    <PaperProvider theme={theme}>
      <NavigationContainer>
        {authState?.isAuthenticated ? <MainNavigator /> : <AuthNavigator />}
      </NavigationContainer>
    </PaperProvider>
  );
};

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
});

export default App;

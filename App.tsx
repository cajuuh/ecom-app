import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { LoginScreen } from './src/screens/LoginScreen';
import { StoreScreen } from './src/screens/StoreScreen';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [profileName, setProfileName] = useState('');

  const handleLogin = (name: string) => {
    setProfileName(name);
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setProfileName('');
  };

  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      {isAuthenticated ? (
        <StoreScreen profileName={profileName} onLogout={handleLogout} />
      ) : (
        <LoginScreen onLogin={handleLogin} />
      )}
    </SafeAreaProvider>
  );
}

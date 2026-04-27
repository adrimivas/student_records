import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { StudentProvider } from './src/context/StudentContext';
import AppNavigator from './src/navigation/AppNavigator';

export default function App() {
  return (
    <StudentProvider>
      <NavigationContainer>
        <AppNavigator />
      </NavigationContainer>
    </StudentProvider>
  );
}
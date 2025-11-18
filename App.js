import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AddReportScreen from './src/screens/AddReportScreen';

// Importando nossas telas
import LoginScreen from './src/screens/LoginScreen';
import MapScreen from './src/screens/MapScreen';

// Criando nosso navegador do tipo "pilha"
const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      {/* O Stack.Navigator gerencia nossas telas em formato de pilha */}
      <Stack.Navigator initialRouteName="Login">
        {/* Cada Stack.Screen é uma tela que o navegador pode exibir */}
        <Stack.Screen
          name="Login"
          component={LoginScreen}
          options={{ headerShown: false }} // Esconde o cabeçalho na tela de Login
        />
        <Stack.Screen
          name="Map"
          component={MapScreen}
          options={{ title: 'Mapa de Alertas' }} // Define o título no cabeçalho
        />
          <Stack.Screen
          name="AddReport"
          component={AddReportScreen}
          options={{
          title: 'Novo Relato', // Título que aparecerá no cabeçalho
          presentation: 'modal', // Faz a tela deslizar de baixo para cima (efeito legal)
        }}
      />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
/**
 * @file App.tsx
 * Raíz de la app: configura el Stack de navegación y registra Home (login) y Register.
 */

import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { HomeScreen } from "./src/presentation/views/home/Home";
import { RegisterScreen } from "./src/presentation/views/register/Register";

/** Rutas del Stack (sin parámetros) */
export type RootStackParamList = {
  HomeScreen: undefined;
  RegisterScreen: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const App = () => (
  <NavigationContainer>
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="HomeScreen" component={HomeScreen} />
      <Stack.Screen
        name="RegisterScreen"
        component={RegisterScreen}
        options={{ headerShown: true, title: "Registro" }}
      />
    </Stack.Navigator>
  </NavigationContainer>
);

export default App;

/**
 * EXPLICACIÓN
 * - Archivo: punto de entrada; define navegación principal de la app.
 * - `RootStackParamList`: tipa rutas para navegar sin errores.
 * - `HomeScreen`: pantalla inicial (login), sin header.
 * - `RegisterScreen`: pantalla de registro, con header y título “Registro”.
 */
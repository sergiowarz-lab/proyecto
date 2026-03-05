/**
 * @file Home.tsx
 * Pantalla de Login: UI del inicio de sesión. Consume el ViewModel (estado) y navega a Register.
 */

import React from "react";
import styles from "./Styles";
import { Text, View, Image, TouchableOpacity } from "react-native";
import { RoundedButton } from "../../components/RoundedButton";
import { CustomTextInput } from "../../components/CustomTextInput";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../../../../App";
import { useNavigation } from "@react-navigation/native";
import useViewModel from "./ViewModel";

export const HomeScreen = () => {
  const { email, password, onChange } = useViewModel();
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();

  return (
    <View style={styles.container}>
      <Image
        source={require("../../../../assets/chef.jpg")}
        style={styles.imageBackground}
      />

      <View style={styles.logoContainer}>
        <Image
          source={require("../../../../assets/logo.png")}
          style={styles.logoImage}
        />
        <Text style={styles.logoText}>FOOD APP</Text>
      </View>

      <View style={styles.form}>
        <Text style={styles.formText}>INGRESAR</Text>

        <CustomTextInput
          image={require("../../../../assets/email.png")}
          placeholder="Correo Electrónico"
          keyboardType="email-address"
          property="email"
          onChangeText={onChange}
          value={email}
        />

        <CustomTextInput
          image={require("../../../../assets/password.png")}
          placeholder="Contraseña"
          keyboardType="default"
          property="password"
          onChangeText={onChange}
          value={password}
          secureTextEntry
        />

        <View style={{ marginTop: 30 }}>
          <RoundedButton
            text="ENTRAR"
            onPress={() => {
              console.log("Email:", email);
              console.log("Password:", password);
            }}
          />
        </View>

        <View style={styles.formRegister}>
          <Text>No tienes cuenta?</Text>
          <TouchableOpacity onPress={() => navigation.navigate("RegisterScreen")}>
            <Text style={styles.formRegisterText}>Regístrate</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default HomeScreen;

/**
 * EXPLICACIÓN
 * - Archivo: construye la UI del login (imagen + logo + formulario) y enlaza inputs controlados.
 * - `useViewModel()`: provee `email`, `password` y `onChange` (separa lógica de la vista).
 * - `RoundedButton`: ejecuta la acción de “Entrar” (aquí solo imprime; luego será autenticación real).
 * - `navigation.navigate("RegisterScreen")`: lleva a la pantalla de registro desde el enlace “Regístrate”.
 */
/**
 * @file CustomTextInput.tsx
 * Input reutilizable (ícono + TextInput). Estandariza formularios y evita repetir estilos/layout.
 * Notifica cambios al padre con: onChangeText(property, text)
 */

import React from "react";
import { StyleSheet, View, Image, TextInput, KeyboardType } from "react-native";

interface Props {
  image: any; // ícono (require(...) o { uri })
  placeholder: string;
  value: string;
  keyboardType: KeyboardType;
  secureTextEntry?: boolean; // default: false (contraseñas)
  property: string; // clave del campo: "email", "password", etc.
  onChangeText: (property: string, value: any) => void; // callback al padre
}

export const CustomTextInput = ({
  image,
  placeholder,
  value,
  keyboardType,
  secureTextEntry = false,
  property,
  onChangeText,
}: Props) => (
  <View style={styles.formInput}>
    <Image style={styles.formIcon} source={image} />
    <TextInput
      style={styles.formTextInput}
      placeholder={placeholder}
      keyboardType={keyboardType}
      value={value}
      onChangeText={(text) => onChangeText(property, text)}
      secureTextEntry={secureTextEntry}
    />
  </View>
);

const styles = StyleSheet.create({
  formIcon: { width: 25, height: 25, marginTop: 5 }, // tamaño del ícono
  formInput: { flexDirection: "row", marginTop: 30 }, // fila: ícono + input
  formTextInput: {
    flex: 1,
    borderBottomWidth: 1,
    borderBottomColor: "#AAAAAA",
    marginLeft: 15,
  }, // input con línea inferior
});

/**
 * EXPLICACIÓN
 * - Archivo: define un control de texto con ícono para reutilizar en pantallas (login/registro/perfil).
 * - `property`: identifica qué campo cambió; permite manejo genérico del formulario en el componente padre.
 * - `secureTextEntry`: habilita ocultar texto para contraseñas sin crear otro componente.
 */
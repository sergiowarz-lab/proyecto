/**
 * @file RoundedButton.tsx
 * Botón reutilizable con bordes redondeados para acciones principales (ej. “Registrar”).
 * Usa el color primario del tema (MyColors.primary) y ejecuta un callback al presionar.
 */

import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";
import { MyColors } from "../theme/AppTheme";

interface Props {
  text: string; // texto visible del botón
  onPress: () => void; // acción a ejecutar al presionar
}

export const RoundedButton = ({ text, onPress }: Props) => (
  <TouchableOpacity style={styles.roundedButton} onPress={onPress}>
    <Text style={styles.textButton}>{text}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  roundedButton: {
    width: "100%",
    height: 40,
    backgroundColor: MyColors.primary,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 10,
  },
  textButton: {
    color: "white",
  },
});

/**
 * EXPLICACIÓN
 * - Archivo: define un botón genérico con estilo consistente para toda la app.
 * - `text`: permite reutilizar el componente con distintos labels (Login, Registrar, Guardar, etc.).
 * - `onPress`: desacopla la UI de la lógica; la pantalla decide qué hacer al presionar.
 * - `MyColors.primary`: asegura consistencia con el tema global (cambias el color en AppTheme y se actualiza aquí).
 */
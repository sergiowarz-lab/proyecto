/**
 * @file Styles.tsx
 * Estilos de la pantalla de Registro. Centraliza el layout (fondo, logo) y el contenedor del formulario.
 * Beneficio: mantiene consistencia visual y evita estilos “dispersos” dentro de la vista.
 */

import { StyleSheet } from "react-native";

const RegisterStyles = StyleSheet.create({
  /** Contenedor raíz de la pantalla */
  container: {
    flex: 1,
    backgroundColor: "black",
  },

  /** Imagen de fondo (ocupa la parte superior) */
  imageBackground: {
    width: "100%",
    height: "100%",
    opacity: 0.7,
    bottom: "30%",
  },

  /** Contenedor del logo (superpuesto sobre el fondo) */
  logoContainer: {
    position: "absolute",
    alignSelf: "center",
    top: "5%",
    alignItems: "center",
  },

  /** Tamaño del logo */
  logoImage: {
    width: 100,
    height: 100,
  },

  /** Texto del logo / título de la pantalla */
  logoText: {
    color: "white",
    textAlign: "center",
    fontSize: 20,
    marginTop: 10,
    fontWeight: "bold",
  },

  /** Caja del formulario (panel blanco inferior) */
  form: {
    width: "100%",
    height: "70%",
    backgroundColor: "white",
    position: "absolute",
    bottom: 0,
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    padding: 30,
  },

  /** Título del formulario (ej. “Registro”) */
  formText: {
    fontWeight: "bold",
    fontSize: 16,
  },

  /** Ícono dentro del input */
  formIcon: {
    width: 25,
    height: 25,
    marginTop: 5,
  },

  /** Contenedor fila para input (ícono + TextInput) */
  formInput: {
    flexDirection: "row",
    marginTop: 25,
  },

  /** Estilo del TextInput */
  formTextInput: {
    flex: 1,
    borderBottomWidth: 1,
    borderBottomColor: "#AAAAAA",
    marginLeft: 15,
  },

  /** Fila inferior (ej. “¿Ya tienes cuenta?” + link) */
  formRegister: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 10,
  },

  /** Link/acción (subrayado) */
  formRegisterText: {
    fontStyle: "italic",
    color: "orange",
    borderBottomWidth: 1,
    borderBottomColor: "orange",
    fontWeight: "bold",
    marginLeft: 10,
  },
});

export default RegisterStyles;

/**
 * EXPLICACIÓN
 * - Archivo: define estilos reutilizables para la vista Register (fondo, logo, panel del formulario e inputs).
 * - Función: separar presentación (StyleSheet) de la lógica de la pantalla; facilita mantenimiento y consistencia.
 * - `form`: crea un “panel” inferior redondeado para el formulario; `imageBackground` + `logoContainer` generan
 *   la parte superior con imagen/overlay y logo.
 */
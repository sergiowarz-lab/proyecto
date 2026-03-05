/**
 * @file ViewModel.tsx
 * ViewModel de la pantalla Register: mantiene el estado del formulario y expone handlers reutilizables.
 * Beneficio: separa lógica (estado/acciones) de la UI (Register.tsx).
 */

import { useState } from "react";

const RegisterViewModel = () => {
  /** Estado del formulario (inputs controlados) */
  const [values, setValues] = useState({
    name: "",
    lastname: "",
    phone: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  /**
   * Actualiza cualquier campo del formulario usando su clave.
   * Ej: onChange("email", "a@b.com")
   */
  const onChange = (property: string, value: any) => {
    setValues({ ...values, [property]: value });
  };

  /** Acción de registro (por ahora: imprime los datos) */
  const register = () => {
    console.log(JSON.stringify(values));
  };

  /** Retorna datos y acciones para ser consumidos por la vista */
  return {
    ...values,
    onChange,
    register,
  };
};

export default RegisterViewModel;

/**
 * EXPLICACIÓN
 * - Archivo: concentra el estado de los inputs y las acciones del formulario de registro.
 * - `values`: objeto con todos los campos; cada input lee su valor desde aquí.
 * - `onChange`: handler genérico; actualiza el campo indicado sin crear funciones por cada input.
 * - `register`: punto único para ejecutar la lógica de envío/validación (luego se conectará a un caso de uso/API).
 */
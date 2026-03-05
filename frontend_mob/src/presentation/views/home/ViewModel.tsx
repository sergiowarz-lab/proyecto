/**
 * @file ViewModel.tsx
 * ViewModel de Home (login): maneja el estado de los inputs (email/password) y expone un onChange genérico.
 */

import { useState } from "react";

const HomeViewModel = () => {
  const [values, setValues] = useState({
    email: "",
    password: "",
  });

  /** Actualiza cualquier campo del formulario: onChange("email", "a@b.com") */
  const onChange = (property: string, value: any) => {
    setValues({ ...values, [property]: value });
  };

  return {
    ...values,
    onChange,
  };
};

export default HomeViewModel;

/**
 * EXPLICACIÓN
 * - Archivo: centraliza el estado del login para separar lógica (ViewModel) de la UI (Home.tsx).
 * - `values`: objeto con los campos controlados del formulario.
 * - `onChange`: handler único que actualiza el campo indicado por `property` (evita un handler por input).
 */
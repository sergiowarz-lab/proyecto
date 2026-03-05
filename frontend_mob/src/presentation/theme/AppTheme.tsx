export const MyColors = {
  background: "#EEEEEE",    /** Fondo base para pantallas/contenedores */
  primary: "#F4991A",       /** Color principal (acciones/elementos destacados) */
  secondary: "#E14D2A",     /** Color secundario (acentos/acciones alternativas) */
} as const;

export type MyColorsKey = keyof typeof MyColors;
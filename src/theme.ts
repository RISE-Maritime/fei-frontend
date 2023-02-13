import { DefaultTheme } from "styled-components";

export type SizeOptions = "xs" | "sm" | "lg" | "xl";

const theme: DefaultTheme = {
  colors: {
    navbarBg: "#222222",
    text: {
      bright: "#FFF",
    },
  },
  fontFamilies: {
    headerText: "Code pro",
  },
  spacing: {
    xs: "0.5rem",
    sm: "0.75rem",
    default: "1rem",
    md: "1.5rem",
    lg: "2rem",
    xl: "3rem",
  },
};

export default theme;

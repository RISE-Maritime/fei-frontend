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
};

// const theme = createTheme({
//   palette: {
//     primary: {
//       light: "#e3f2fd",
//       main: "#90caf9",
//       dark: "#97a7b2",
//     },
//     secondary: {
//       main: "#cbe1e4",
//       light: "#fcf8f4",
//     },
//     success: {
//       main: "#66bb6a",
//       light: "#81c784",
//     },
//   },
// })

export default theme;

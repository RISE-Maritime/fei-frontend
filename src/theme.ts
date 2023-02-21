import { DefaultTheme } from "styled-components";

export type SizeOptions = "xs" | "sm" | "lg" | "xl";

// TODO: remove when Material-UI is completely gone, for backchecking purposes
// const theme: DefaultTheme = {
//   colors: {
//     navbarBg: "#222222",
//     text: {
//       bright: "#FFF",
//     },
//     primary: "#019CA6",
//     primaryDark: "#107E88",
//     error: "#E83D63",
//     errorDark: "#C30B34",
//     white: "#fff",
//     black: "#000",
//     shaded: "#F0F0F0",
//     shadedBorder: "#DADADA",
//     action: "#FFF",
//     actionDark: "#F0F0F0",
//   },
//   fontFamilies: {
//     headerText: "Code pro",
//     actionButton: "Helvetica",
//     buttonText: "Code pro",
//     buttonTextHover: "Code pro bold",
//   },
//   spacing: {
//     xs: "0.5rem", // 8px
//     sm: "0.75rem", // 12px
//     default: "1rem", // 16ox
//     md: "1.5rem", // 24px
//     lg: "2rem", // 32px
//     xl: "3rem", // 48px
//   },
// };

const theme: DefaultTheme = {
  colors: {
    black: "black",
    white: "white",
    navbarBg: "#222222",
  },
  text: {
    primary: {
      color: "black",
      colorContrast: "white",
      fontFamily: "Lato",
      fontSize: "16px",
      letterSpacing: 0,
      lineHeight: " 20px",
      boldFontWeight: 700,
    },
    error: {
      color: "red",
      colorContrast: "red",
      fontFamily: "Lato",
      fontSize: "16px",
      letterSpacing: 0,
      lineHeight: " 20px",
      boldFontWeight: 700,
    },
    chip: {
      color: "black",
      boldFontWeight: 700,
      colorContrast: "white",
      backgroundColor: "white",
      fontFamily: "Lato regular",
      fontSize: "12px",
      letterSpacing: 0,
      lineHeight: "11px",
      border: "1px solid #C8C8C8",
    },
  },
  buttons: {
    primary: {
      backgroundColor: "#019CA6",
      backgroundColorHover: "#107E88",
      color: "white",
      border: "unset",
      text: {
        color: "#FFFFFF",
        colorContrast: "black",
        fontFamily: "Code Pro",
        fontSize: "12px",
        boldFontWeight: 700,
        letterSpacing: 0,
        lineHeight: "14px",
      },
    },
    error: {
      // Vad är den röda knappen i designen?...
      backgroundColor: "#019CA6",
      backgroundColorHover: "#C30B34",
      color: "white",
      border: "unset",
      text: {
        color: "#FFFFFF",
        colorContrast: "black",
        fontFamily: "Code Pro",
        fontSize: "12px",
        boldFontWeight: 700,
        letterSpacing: 0,
        lineHeight: "14px",
      },
    },
    action: {
      border: "1px solid #DADADA",
      backgroundColor: "white",
      backgroundColorHover: "#F0F0F0",
      color: "black",
      text: {
        color: "black",
        boldFontWeight: 700,
        colorContrast: "white",
        fontFamily: "Helvetica",
        fontSize: "12px",
        letterSpacing: 0,
        lineHeight: "14px",
      },
    },
    text: {
      border: "unset",
      backgroundColor: "transparent",
      backgroundColorHover: "transparent",
      color: "black",
      text: {
        color: "black",
        boldFontWeight: 700,
        colorContrast: "white",
        fontFamily: "Lato",
        fontSize: "12px",
        letterSpacing: 0,
        lineHeight: "13px",
      },
    },
  },
  spacing: {
    xs: "0.5rem", // 8px
    sm: "0.75rem", // 12px
    default: "1rem", // 16ox
    md: "1.5rem", // 24px
    lg: "2rem", // 32px
    xl: "3rem", // 48px
  },
};

export default theme;

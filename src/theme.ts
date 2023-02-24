import { DefaultTheme, TextType } from "styled-components";
import { Property } from "csstype";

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

const buttonText: TextType = {
  color: "#FFFFFF",
  colorContrast: "#000",
  fontFamily: "Code Pro",
  fontSize: "1rem",
  boldFontWeight: 700,
  letterSpacing: 0,
  lineHeight: "1",
};

const buttons = {
  color: "white",
  border: "unset",
  boxShadow: "inset 0 -2px 0 0 #107E88",
};

const text = {
  boldFontWeight: 700,
  fontFamily: "Lato",
  fontSize: "1rem",
  letterSpacing: 0 as Property.LetterSpacing,
  lineHeight: "1.375rem",
};

const palette = {
  cyan: "#019CA6",
  black: "#000",
  white: "#fff",
  grey: "#828282",
  darkGrey: "#F6F6F6",
  borderGrey: "#DADADA",
};

const theme: DefaultTheme = {
  colors: {
    primary: palette.cyan,
    black: palette.black,
    white: palette.white,
    navbarBg: "#222",
    dividers: "#c8c8c8",
    darkGrey: palette.darkGrey,
  },
  text: {
    primary: {
      ...text,
      color: "black",
      colorContrast: "white",
    },
    error: {
      ...text,
      color: "red",
      colorContrast: "red",
    },
    chip: {
      color: "black",
      colorContrast: "white",
      boldFontWeight: 700,
      backgroundColor: "white",
      fontFamily: "Lato",
      fontSize: "0.75rem",
      letterSpacing: 0,
      lineHeight: "1",
      border: "1px solid #C8C8C8",
    },
    tabHeaders: {
      ...text,
      color: "#828282",
      colorContrast: palette.black,
      fontSize: "14px",
    },
    label: {
      ...text,
      color: palette.black,
      colorContrast: palette.white,
    },
    input: {
      ...text,
      color: palette.grey,
      colorContrast: palette.white,
      border: `1px solid ${palette.borderGrey}`,
    },
  },
  headers: {
    h1: {
      ...text,
      color: palette.white,
      colorContrast: palette.black,
      fontSize: "18px",
      lineHeight: "20px",
    },
    h2: {
      ...text,
      color: palette.black,
      colorContrast: palette.white,
      fontSize: "18px",
      lineHeight: "20px",
    },
    h3: {
      ...text,
      color: palette.black,
      colorContrast: palette.white,
      fontSize: "1.0rem",
      boldFontWeight: 700,
    },
  },
  buttons: {
    primary: {
      ...buttons,
      backgroundColor: palette.cyan,
      backgroundColorHover: "#107E88",
      text: {
        ...buttonText,
      },
    },
    cancel: {
      ...buttons,
      backgroundColor: "#019CA6",
      backgroundColorHover: "#C30B34",
      text: {
        ...buttonText,
      },
    },
    action: {
      border: `1px solid ${palette.borderGrey}`,
      boxShadow: "none",
      backgroundColor: "white",
      backgroundColorHover: "#F0F0F0",
      color: "black",
      text: {
        ...buttonText,
        color: "black",
        colorContrast: "white",
        fontFamily: "Lato",
        fontSize: "12px",
      },
    },
    text: {
      border: "unset",
      boxShadow: "none",
      backgroundColor: "transparent",
      backgroundColorHover: "transparent",
      color: "black",
      text: {
        ...text,
        color: "black",
        colorContrast: "white",
        fontSize: "0.8rem",
      },
    },
  },
  spacing: {
    xs: "0.5rem", // 8px
    sm: "0.75rem", // 12px
    default: "1rem", // 16px
    md: "1.5rem", // 24px
    lg: "2rem", // 32px
    xl: "3rem", // 48px
  },
};

export default theme;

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

const palette = {
  cyan: "#019CA6",
  black: "#000",
  white: "#fff",
  grey: "#828282",
  greyLightest: "#F6F6F6",
  greyLight: "#c8c8c8",
  greyDark: "#555",
  borderGrey: "#c8c8c8",
};

const typography = {
  fontPrimary: "Lato",
  fontHeading: "CodePro-Bold",
  fontWeightBold: "600",
  fontWeightNormal: "400",
  fontSizeXs: "0.75rem", // 12px
  fontSizeSm: "0.875rem", // 14px
  fontSizeDefault: "1rem", // 16px
  fontSizeM: "1.125rem", //18px
  fontSizeL: "1.5rem", //24px
  lineHeightDefault: "1.5rem",
};

const buttonText: TextType = {
  color: palette.white,
  colorContrast: palette.black,
  fontFamily: typography.fontHeading,
  fontSize: typography.fontSizeDefault,
  fontWeight: typography.fontWeightBold,
  lineHeight: "1",
};

const buttons = {
  color: palette.white,
  border: "unset",
  boxShadow: "inset 0 -2px 0 0 #107E88",
};

const text = {
  boldFontWeight: typography.fontWeightBold,
  fontFamily: typography.fontPrimary, //Could be removed in the future, as we set default font family on html in index.css
  fontSize: typography.fontSizeDefault,
  lineHeight: typography.lineHeightDefault,
};

const theme: DefaultTheme = {
  colors: {
    primary: palette.cyan,
    black: palette.black,
    white: palette.white,
    navbarBg: palette.black,
    grey: palette.grey,
    greyDark: palette.greyDark,
    greyLight: palette.greyLight,
    greyLightest: palette.greyLightest,
    dividers:palette.greyLight,
    borderGrey: palette.greyLight,
  },
  text: {
    primary: {
      ...text,
      color: palette.black,
      colorContrast: palette.white,
    },
    error: {
      ...text,
      color: "red",
      colorContrast: "red",
    },
    chip: {
      color: palette.black,
      colorContrast: palette.white,
      fontWeight: typography.fontWeightBold,
      backgroundColor: palette.white,
      fontFamily: typography.fontPrimary,
      fontSize: typography.fontSizeXs,
      lineHeight: "1",
      border:`1px solid ${palette.borderGrey}`,
    },
    tabHeaders: {
      ...text,
      color: "#828282",
      colorContrast: palette.black,
      fontSize: typography.fontSizeSm,
    },
    label: {
      ...text,
      color: palette.black,
      colorContrast: palette.white,
    },
    input: {
      ...text,
      color: palette.black,
      colorContrast: palette.white,
      colorPlaceholder: palette.grey,
      border: `1px solid ${palette.borderGrey}`,
    },
  },
  headers: {
    h1: {
      ...text,
      color: palette.white,
      colorContrast: palette.black,
      fontFamily: typography.fontHeading,
      fontSize: typography.fontSizeM,
      lineHeight: "1",
      fontWeight: typography.fontWeightNormal,
    },
    h2: {
      ...text,
      color: palette.black,
      colorContrast: palette.white,
      fontFamily: typography.fontHeading,
      fontSize: typography.fontSizeM,
      lineHeight: "1",
      fontWeight: typography.fontWeightNormal,
    },
    h3: {
      ...text,
      color: palette.black,
      colorContrast: palette.white,
      fontFamily: typography.fontHeading,
      fontSize: typography.fontSizeDefault,
      fontWeight: typography.fontWeightNormal,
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
      backgroundColor: "#E83C63",
      backgroundColorHover: "#C30B34",
      boxShadow: "inset 0 -2px 0 0 #C30B34",
      text: {
        ...buttonText,
      },
    },
    action: {
      border: `1px solid ${palette.borderGrey}`,
      boxShadow: "none",
      backgroundColor: palette.white,
      backgroundColorHover: palette.greyLightest,
      color: palette.black,
      text: {
        ...buttonText,
        color: palette.black,
        colorContrast: palette.white,
        fontFamily: typography.fontPrimary,
        fontSize: typography.fontSizeXs,
      },
    },
    text: {
      border: "unset",
      boxShadow: "none",
      backgroundColor: "transparent",
      backgroundColorHover: "transparent",
      color: palette.black,
      text: {
        ...text,
        color: palette.black,
        colorContrast: palette.white,
        fontSize: typography.fontSizeSm,
      },
    },
  },
  spacing: {
    xxs: "0.25rem", // 4px
    xs: "0.5rem", // 8px
    sm: "0.75rem", // 12px
    default: "1rem", // 16px
    md: "1.5rem", // 24px
    lg: "2rem", // 32px
    xl: "3rem", // 48px
  },
};

export default theme;

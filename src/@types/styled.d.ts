import "styled-components";
import theme from "../theme";
import { Property } from "csstype";

declare module "styled-components" {
  //   export type DefaultTheme = typeof theme;
  interface TextType {
    color: Property.Color;
    colorContrast: Property.Color;
    backgroundColor?: Property.Background;
    fontFamily: Property.FontFamily;
    fontSize: Property.FontSize;
    boldFontWeight: Property.FontWeight;
    lineHeight: Property.LineHeight;
    border?: Property.Border;
    letterSpacing?: Property.LetterSpacing;
    padding?: Property.Padding;
  }

  interface ButtonType {
    color: Property.Color;
    colorHover?: Property.Color;
    backgroundColor: Property.Color;
    backgroundColorHover: Property.Color;
    border: Property.Border;
    boxShadow: Property.BoxShadow;
    text: TextType;
  }

  export interface DefaultTheme {
    colors: {
      black: Property.Color;
      white: Property.Color;
      primary: Property.Color;
      grey: Property.Color;
      greyDark: Property.Color;
      greyLight: Property.Color;
      greyLightest: Property.Color;
      navbarBg: Property.Color;
      dividers: Property.Color;
      borderGrey: Property.Color;
    };
    text: {
      primary: TextType;
      error: TextType;
      chip: TextType;
      tabHeaders: TextType;
      label: TextType;
      input: TextType;
    };
    headers: {
      h1: TextType;
      h2: TextType;
      h3: TextType;
    };
    buttons: {
      primary: ButtonType;
      cancel: ButtonType;
      action: ButtonType;
      text: ButtonType;
    };
    spacing: {
      xxs: string;
      xs: string;
      sm: string;
      default: string;
      md: string;
      lg: string;
      xl: string;
    };
  }
  // export interface DefaultTheme {
  //   colors: {
  //     navbarBg?: string;
  //     text: {
  //       bright: string;
  //     };
  //     primary: string;
  //     primaryDark: string;
  //     error: string;
  //     errorDark: string;
  //     white: string;
  //     black: string;
  //     action: string;
  //     actionDark: string;

  //     shaded: string;
  //     shadedBorder: string;
  //   };
  //   fontFamilies: {
  //     actionButton: string;
  //     headerText: string;
  //     buttonText: string;
  //     buttonTextHover: string;
  //   };
  //   spacing: {
  //     xs: string;
  //     sm: string;
  //     default: string;
  //     md: string;
  //     lg: string;
  //     xl: string;
  //   };
  // }
}

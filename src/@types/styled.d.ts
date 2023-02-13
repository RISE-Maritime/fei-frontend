import "styled-components";
import theme from "../theme";

declare module "styled-components" {
  //   export type DefaultTheme = typeof theme;
  export interface DefaultTheme {
    colors: {
      navbarBg?: string;
      text: {
        bright: string;
      };
    };
    fontFamilies: {
      headerText: string;
    };
    spacing: {
      xs: string;
      sm: string;
      default: string;
      md: string;
      lg: string;
      xl: string;
    };
  }
}

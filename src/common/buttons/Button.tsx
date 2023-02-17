import React from "react";
import styled from "styled-components/macro";
import theme from "../../theme";

type Props = {
  variant: keyof typeof theme["buttons"];
  bold?: boolean;
  children: React.ReactNode;
};

const Button = styled.button<Props>`
  all: unset;
  background-color: ${({ theme, variant }) =>
    theme.buttons[variant].backgroundColor};
  border: ${({ theme, variant }) => theme.buttons[variant].border};
  color: ${({ theme, variant }) => theme.buttons[variant].text.color};
  font-family: ${({ theme, variant }) =>
    theme.buttons[variant].text.fontFamily};
  font-size: ${({ theme, variant }) => theme.buttons[variant].text.fontSize};
  letter-spacing: ${({ theme, variant }) =>
    theme.buttons[variant].text.letterSpacing};
  line-height: ${({ theme, variant }) =>
    theme.buttons[variant].text.lineHeight};
  padding: ${({ theme }) => `${theme.spacing.xs} ${theme.spacing.sm}`};
  cursor: pointer;

  &:hover,
  :focus,
  :active {
    background-color: ${({ theme, variant }) =>
      theme.buttons[variant].backgroundColorHover};
  }
`;

export default Button;

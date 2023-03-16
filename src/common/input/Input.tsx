import React from "react";
import styled from "styled-components/macro";
import { Flex } from "../containers";

type Props = React.InputHTMLAttributes<HTMLInputElement> & {
  unit?: string;
};

const Input: React.FC<Props> = ({ unit, ...props }) => {
  return (
    <Container align="center" justify={"space-between"}>
      <StyledInput {...props} />
      {unit && <Unit>{unit}</Unit>}
    </Container>
  );
};

const Container = styled(Flex)`
  position: relative;
`;

const Unit = styled.span`
  position: absolute;
  right: 0;
  top: 0;
  bottom: 0;
  font-family: ${({ theme }) => theme.text.input.fontFamily};
  font-size: ${({ theme }) => theme.text.input.fontSize};
  background-color: ${({ theme }) => theme.colors.greyLightest};
  letter-spacing: ${({ theme }) => theme.text.input.letterSpacing};
  line-height: ${({ theme }) => theme.text.input.lineHeight};
  padding: ${({ theme }) => theme.spacing.xs};
  color: ${({ theme }) => theme.text.input.color};
  border: ${({ theme }) => theme.text.input.border};
  border-left: 2px solid ${({ theme }) => theme.colors.greyLightest};
  box-sizing: border-box;
`;

const StyledInput = styled.input<Props>`
  font-family: ${({ theme }) => theme.text.input.fontFamily};
  font-size: ${({ theme }) => theme.text.input.fontSize};
  border: ${({ theme }) => theme.text.input.border};
  background-color: ${({ theme }) => theme.text.input.backgroundColor};
  letter-spacing: ${({ theme }) => theme.text.input.letterSpacing};
  line-height: ${({ theme }) => theme.text.input.lineHeight};
  padding: ${({ theme }) => theme.spacing.xs};
  color: ${({ theme }) => theme.text.input.color};
  width: 100%;
  box-sizing: border-box;

  &:focus {
    outline: 1px solid ${({ theme }) => theme.colors.primary};
  }
  &:focus::placeholder {
    color: transparent;
  }
  &:disabled {
    background-color: ${({ theme }) => theme.colors.greyLightest};
  }
  &::-webkit-outer-spin-button,
  &::-webkit-inner-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }
  &[type="number"] {
    -moz-appearance: textfield;
  }
`;

export default Input;

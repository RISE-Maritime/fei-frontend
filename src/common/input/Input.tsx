import styled from "styled-components/macro";

type Props = {
  unit?: string;
};

const Input = styled.input<Props>`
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

  &::after {
    content: "span";
  }
  &:focus {
    outline: 1px solid ${({ theme }) => theme.colors.primary};
  }
  &:focus::placeholder {
    color: transparent;
  }
  &:disabled {
    background-color: ${({ theme }) => theme.colors.darkGrey};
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

import React, { useEffect } from "react";
import styled from "styled-components/macro";
import { Flex } from "../containers";

type Props = React.InputHTMLAttributes<HTMLInputElement> & {
  unit?: string;
};

const Input: React.FC<Props> = ({ unit, ...props }) => {
  const unitRef = React.useRef<HTMLSpanElement>(null);

  // useEffect(() => {}, [unitRef.current])

  return (
    <Container align="center" justify="space-between">
      <StyledInput {...props} paddingRight={unitRef.current?.offsetWidth} />
      {unit && <Unit ref={unitRef}>{unit}</Unit>}
    </Container>
  );
};

const Container = styled(Flex)`
  position: relative;
`;

const Unit = styled.span`
  position: absolute;
  right: 1px;
  top: 1px;
  bottom: 1px;
  font-family: ${({ theme }) => theme.text.input.fontFamily};
  font-size: ${({ theme }) => theme.text.input.fontSize};
  background-color: ${({ theme }) => theme.colors.greyLightest};
  line-height: ${({ theme }) => theme.text.input.lineHeight};
  padding: ${({ theme }) => theme.spacing.xs};
  color: ${({ theme }) => theme.text.input.colorPlaceholder};
  border-top-right-radius: ${({ theme }) => theme.spacing.xxs};
  border-bottom-right-radius: ${({ theme }) => theme.spacing.xxs};
`;

const StyledInput = styled.input<Props & { paddingRight?: number }>`
  font-family: ${({ theme }) => theme.text.input.fontFamily};
  font-size: ${({ theme }) => theme.text.input.fontSize};
  border: ${({ theme }) => theme.text.input.border};
  background-color: ${({ theme }) => theme.text.input.backgroundColor};
  line-height: ${({ theme }) => theme.text.input.lineHeight};
  padding: ${({ theme }) => theme.spacing.xs};
  color: ${({ theme }) => theme.text.input.color};
  width: 100%;
  border-radius: ${({ theme }) => theme.spacing.xxs};
  padding-right: ${({ paddingRight }) =>
    paddingRight != null ? paddingRight + 2 : 0}px;

  :focus {
    outline: 1px solid ${({ theme }) => theme.colors.primary};
  }

  :focus::placeholder {
    color: transparent;
  }

  ::placeholder {
    color: ${({ theme }) => theme.text.input.colorPlaceholder};
  }

  ::-moz-placeholder {
    opacity: 1;
  }

  :disabled {
    background-color: ${({ theme }) => theme.colors.greyLightest};
  }

  ::-webkit-outer-spin-button,
  ::-webkit-inner-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }

  [type="number"] {
    -moz-appearance: textfield;
  }
`;

export default Input;

import React, { useRef } from "react";
import * as RadixLabel from "@radix-ui/react-label";
import styled from "styled-components/macro";
import { Flex } from "../containers";
import { nanoid } from "nanoid/non-secure";

type Props = {
  label: string;
  children: React.ReactNode;
};

const Label: React.FC<Props> = ({ label, ...props }) => {
  const id = useRef<string>(nanoid());

  const renderChildren = () => {
    return React.Children.map(props.children, (child) =>
      React.cloneElement(child as any, { id: id.current })
    );
  };

  return (
    <Flex column gap="8px">
      <RadixLabelRoot htmlFor={id.current} {...props}>
        {label}
      </RadixLabelRoot>
      {renderChildren()}
    </Flex>
  );
};

const RadixLabelRoot = styled(RadixLabel.Root)`
  text-transform: capitalize;
  font-family: ${({ theme }) => theme.text.label.fontFamily};
  font-size: ${({ theme }) => theme.text.label.fontSize};
  border: ${({ theme }) => theme.text.label.border};
  color: ${({ theme }) => theme.text.label.color};
  background-color: ${({ theme }) => theme.text.label.backgroundColor};
  letter-spacing: ${({ theme }) => theme.text.label.letterSpacing};
  line-height: ${({ theme }) => theme.text.label.lineHeight};
`;

export default Label;

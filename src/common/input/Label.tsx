import React, { useRef } from "react";
import * as RadixLabel from "@radix-ui/react-label";
import styled from "styled-components/macro";
import { Flex } from "../containers";
import { nanoid } from "nanoid/non-secure";
import { Icon, Tooltip } from "../components";
import { faQuestionCircle } from "@fortawesome/free-regular-svg-icons";

type Props = {
  label: string;
  children: React.ReactNode;
  tooltip?: string;
};

const Label: React.FC<Props> = ({ label, tooltip, ...props }) => {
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
        {tooltip && (
          <Tooltip tooltip={tooltip}>
            <Icon icon={faQuestionCircle} />
          </Tooltip>
        )}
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

  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};
`;

export default Label;

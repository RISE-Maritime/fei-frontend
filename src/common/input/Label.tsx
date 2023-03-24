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
    <Flex column gap="xs">
      <RadixLabelRoot htmlFor={id.current} {...props}>
        {label}
        {tooltip && (
          <TooltipWrapper>
            <Tooltip tooltip={tooltip}>
              <StyledIcon icon={faQuestionCircle} size="xs" />
            </Tooltip>
          </TooltipWrapper>
        )}
      </RadixLabelRoot>
      {renderChildren()}
    </Flex>
  );
};

const RadixLabelRoot = styled(RadixLabel.Root)`
  position: relative;
  align-self: flex-start;
  font-family: ${({ theme }) => theme.text.label.fontFamily};
  font-size: ${({ theme }) => theme.text.label.fontSize};
  color: ${({ theme }) => theme.text.label.color};
  line-height: 1;
`;

const TooltipWrapper = styled.span`
  position: absolute;
  top: -6px;
  right: -1rem;
`;

const StyledIcon = styled(Icon)`
  color: ${({ theme }) => theme.colors.greyDark};
`;

export default Label;

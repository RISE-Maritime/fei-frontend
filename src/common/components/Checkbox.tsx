import React from "react";
import styled from "styled-components";
import theme from "../../theme";
import * as RadixCheckbox from "@radix-ui/react-checkbox";
import { faCheck } from "@fortawesome/free-solid-svg-icons";
import Icon from "./Icon";
import { Flex } from "../containers";
import { SizeProp } from "@fortawesome/fontawesome-svg-core";

type Props = {
  id: string;
  label: string;
  defaultChecked?: boolean;
  checked?: boolean;
  onCheckedChange?: (checked: boolean | "indeterminate") => void;
  disabled?: boolean;
  required?: boolean;
  size?: SizeProp;
};

const Checkbox: React.FC<Props> = React.forwardRef<HTMLButtonElement, Props>(
  ({ label, ...props }, forwardedRef) => {
    return (
      <Flex align="center" gap="8px">
        <CheckboxRoot aria-label={label} {...props} ref={forwardedRef}>
          <CheckboxIndicator>
            <Icon icon={faCheck} />
          </CheckboxIndicator>
        </CheckboxRoot>
        <CheckboxLabel htmlFor={props.id}>{label}</CheckboxLabel>
      </Flex>
    );
  }
);

const CheckboxRoot = styled(RadixCheckbox.Root)`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 1.125rem;
  height: 1.125rem;
  background-color: ${({ theme }) => theme.colors.white};
  border: 1px solid #019ca6; // TODO: take from theme
  color: ${({ theme }) => theme.colors.white};
  cursor: pointer;

  &[data-state="checked"] {
    background-color: #019ca6; // TODO: take from theme
  }
  `;
const CheckboxIndicator = styled(RadixCheckbox.Indicator)`
`;
const CheckboxLabel = styled.label`
  cursor: pointer;
`;

export default Checkbox;

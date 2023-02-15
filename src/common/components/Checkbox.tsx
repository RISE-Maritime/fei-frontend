import React from "react";
import styled from "styled-components";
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
      <StyledFlex align="center" gap="8px">
        <CheckboxRoot aria-label={label} {...props} ref={forwardedRef}>
          <CheckboxIndicator>
            <Icon icon={faCheck} />
          </CheckboxIndicator>
        </CheckboxRoot>
        <CheckboxLabel htmlFor={props.id}>{label}</CheckboxLabel>
      </StyledFlex>
    );
  }
);

const CheckboxRoot = styled(RadixCheckbox.Root)`
  background-color: transparent;
  border: 1px solid #019ca6; // TODO: take from theme
  color: white;
  width: 18px;
  height: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  &[data-state="checked"] {
    background-color: #019ca6;
  }
  cursor: pointer;
`;
const CheckboxIndicator = styled(RadixCheckbox.Indicator)`
  align-items: "center";
  display: "flex";
  height: "100%";
  justify-content: "center";
  width: "100%";
`;
const CheckboxLabel = styled.label`
  cursor: pointer;
`;
const StyledFlex = styled(Flex)`
  cursor: pointer;
`;

export default Checkbox;

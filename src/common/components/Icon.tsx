import React from "react";
import {
  FontAwesomeIcon,
  FontAwesomeIconProps,
} from "@fortawesome/react-fontawesome";
import { Flex } from "../containers";
import styled from "styled-components/macro";
import { SizeOptions } from "../../theme";

type Props = {
  icon: FontAwesomeIconProps["icon"];
  size?: SizeOptions; //FontAwesomeIconProps["size"];
  label?: string;
  onClick?: (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void;
  className?: string;
  "aria-label"?: string;
};

const Icon = React.forwardRef<any, Props>(
  ({ label, onClick, ...props }, forwardedRef) => {
    let usedProps = !onClick ? { ...props } : {};
    let component = (
      <StyledFlex
        {...usedProps}
        ref={!onClick ? forwardedRef : undefined}
        align="center"
        gap="8px"
      >
        <FontAwesomeIcon {...props} />
        {label && <Label size={props.size}>{label}</Label>}
      </StyledFlex>
    );

    if (!!onClick)
      return (
        <UnstyledButton onClick={onClick} {...props} ref={forwardedRef}>
          {component}
        </UnstyledButton>
      );

    return component;
  }
);

// fa-xs {
//   font-size: 0.75em;
//   line-height: 0.0833333337em;
//   vertical-align: 0.125em;
// }

// .fa-sm {
//   font-size: 0.875em;
//   line-height: 0.0714285718em;
//   vertical-align: 0.0535714295em;
// }

// .fa-lg {
//   font-size: 1.25em;
//   line-height: 0.05em;
//   vertical-align: -0.075em;
// }

// .fa-xl {
//   font-size: 1.5em;
//   line-height: 0.0416666682em;
//   vertical-align: -0.125em;
// }

const FONT_SIZES = {
  xs: "0.60em",
  sm: "0.75em",
  md: "0.85em",
  lg: "1.0em",
  xl: "1.25em",
};

const UnstyledButton = styled.button`
  border: none;
  background-color: transparent;
  color: inherit;
  font-size: inherit;
  font-family: inherit;
  &:focus {
    border: none;
    box-shadow: none;
  }
  cursor: pointer;
`;

const StyledFlex = styled(Flex)``;
const Label = styled.span<{
  size?: SizeOptions;
}>`
  font-size: ${({ size }) => FONT_SIZES[size ?? "md"]};
`;

export default Icon;

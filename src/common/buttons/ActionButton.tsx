import React from "react";
import styled from "styled-components/macro";
import Button from "./Button";

type Props = {
  type?: "submit" | "reset" | "button" | undefined;
  children: string;
  icon: React.ReactNode;
};

/* 
  TODO: Make sure the html is valid for buttons with icons.
  It's not allowed to use divs inside buttons.
*/

const ActionButton: React.FC<Props> = React.forwardRef<
  HTMLButtonElement,
  Props
>(({ icon, children, ...props }, forwardedRef) => {
  return (
    <StyledButton ref={forwardedRef} {...props} variant="action">
      {icon}
      {children}
    </StyledButton>
  );
});

const StyledButton = styled(Button)`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.xs};
  padding: ${({ theme }) => `${theme.spacing.xs} ${theme.spacing.sm}`};
  &[disabled] {
    background-color: ${({ theme }) => theme.colors.greyLightest};
    color: ${({ theme }) => theme.colors.greyDark};
  }
`;

export default ActionButton;

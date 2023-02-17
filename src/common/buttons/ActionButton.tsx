import React from "react";
import styled from "styled-components/macro";
import Button from "./Button";

type Props = {
  children: string;
  icon: React.ReactNode;
};

const ActionButton: React.FC<Props> = ({ icon, children, ...props }) => {
  return (
    <StyledButton {...props} variant="action">
      {icon}
      {children}
    </StyledButton>
  );
};

const StyledButton = styled(Button)`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.sm};
`;

export default ActionButton;

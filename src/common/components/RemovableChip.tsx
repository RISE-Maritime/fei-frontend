import { faClose } from "@fortawesome/free-solid-svg-icons";
import React from "react";
import styled from "styled-components/macro";
import Chip from "./Chip";
import Icon from "./Icon";

type Props = {
  children: React.ReactNode;
  bold?: boolean;
  onClose: () => void;
};

const RemovableChip: React.FC<Props> = ({ children, onClose, bold }) => {
  return (
    <StyledChip bold={bold}>
      {children}
      <Icon onClick={onClose} icon={faClose} />
    </StyledChip>
  );
};

const StyledChip = styled(Chip)`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.xs};
`;

export default RemovableChip;

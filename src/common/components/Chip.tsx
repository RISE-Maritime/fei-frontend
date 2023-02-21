import styled from "styled-components/macro";

type Props = {
  bold?: boolean;
};

// display: flex;
// align-items: center;
const Chip = styled.div<Props>`
  border-radius: 14px;
  border: ${({ theme }) => theme.text.chip.border ?? ""};
  background-color: ${({ theme }) => theme.text.chip.backgroundColor};
  color: ${({ theme }) => theme.text.chip.color};
  font-family: ${({ theme }) => theme.text.chip.fontFamily};
  font-size: ${({ theme }) => theme.text.chip.fontSize};
  letter-spacing: ${({ theme }) => theme.text.chip.letterSpacing};
  line-height: ${({ theme }) => theme.text.chip.lineHeight};
  padding: ${({ theme }) => `${theme.spacing.xs} ${theme.spacing.sm}`};
  font-weight: ${({ bold, theme }) =>
    bold ? theme.text.chip.boldFontWeight : ""};
`;

export default Chip;

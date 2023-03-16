import styled from "styled-components/macro";

type Props = {
  bold?: boolean;
};

const Chip = styled.div<Props>`
  border-radius: 2em;
  border: ${({ theme }) => theme.text.chip.border ?? ""};
  background-color: ${({ theme }) => theme.text.chip.backgroundColor};
  color: ${({ theme }) => theme.text.chip.color};
  font-family: ${({ theme }) => theme.text.chip.fontFamily};
  font-size: ${({ theme }) => theme.text.chip.fontSize};
  line-height: ${({ theme }) => theme.text.chip.lineHeight};
  padding: ${({ theme }) => `${theme.spacing.xs} ${theme.spacing.sm}`};
  font-weight: ${({ bold, theme }) =>
    bold ? theme.text.chip.boldFontWeight : ""};
`;

export default Chip;

import styled from "styled-components/macro";

type Props = {};

const Explanation = styled.span<Props>`
  font-family: ${({ theme }) => theme.text.explanation.fontFamily};
  font-size: ${({ theme }) => theme.text.explanation.fontSize};
  font-weight: ${({ theme }) => theme.text.explanation.fontWeight};
  line-height: ${({ theme }) => theme.text.explanation.lineHeight};
  color: ${({ theme }) => theme.text.explanation.color};
`;

export default Explanation;

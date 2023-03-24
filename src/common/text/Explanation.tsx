import styled from "styled-components/macro";

type Props = {};

const Explanation = styled.p<Props>`
  margin-top: ${({ theme }) => theme.spacing.sm};
  margin-bottom: 0; 
  font-family: ${({ theme }) => theme.text.explanation.fontFamily};
  font-size: ${({ theme }) => theme.text.explanation.fontSize};
  line-height: ${({ theme }) => theme.text.explanation.lineHeight};

  :first-child {
    margin-top: 0;
  }
`;

export default Explanation;

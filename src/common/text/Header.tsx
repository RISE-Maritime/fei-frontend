import React from "react";
import styled from "styled-components/macro";
import theme from "../../theme";

type Props = {
  type: keyof typeof theme.headers;
  children: React.ReactNode;
};

const Header: React.FC<Props> = (props) => {
  return (
    <StyledHeader type={props.type} as={props.type}>
      {props.children}
    </StyledHeader>
  );
};

const StyledHeader = styled.h1<{ type: keyof typeof theme.headers }>`
  font-family: ${({ theme, type }) => theme.headers[type].fontFamily};
  font-size: ${({ theme, type }) => theme.headers[type].fontSize};
  font-weight: ${({ theme, type }) => type === "h3" ? theme.headers[type].boldFontWeight : "400" };
  border: ${({ theme, type }) => theme.headers[type].border};
  background-color: ${({ theme, type }) => theme.headers[type].backgroundColor};
  letter-spacing: ${({ theme, type }) => theme.headers[type].letterSpacing};
  line-height: ${({ theme, type }) => theme.headers[type].lineHeight};
  color: ${({ theme, type }) => theme.headers[type].color};
  padding: ${({ theme, type }) =>
      theme.headers[type].padding ?? theme.spacing.default}
    0;
  margin: 0;
`;

export default Header;

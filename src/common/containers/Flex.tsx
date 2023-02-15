import React, { memo } from "react";
import styled from "styled-components";
import { Property } from "csstype";

type BaseProps = {
  align?: Property.AlignItems;
  justify?: Property.JustifyContent;
  gap?: Property.Gap;
  column?: boolean;
  onClick?: () => void;
};

type Props = BaseProps & {
  children?: React.ReactNode;
};

const Flex = React.forwardRef<HTMLDivElement, Props>(
  ({ children, ...props }, forwardedRef) => {
    return (
      <StyledFlex ref={forwardedRef} {...props}>
        {children}
      </StyledFlex>
    );
  }
);

const StyledFlex = styled.div<BaseProps>`
  display: flex;
  flex-direction: ${({ column }) => (column ? "column" : "row")};
  align-items: ${({ align }) => align ?? ""};
  justify-content: ${({ justify }) => justify ?? ""};
  gap: ${({ gap }) => gap ?? ""};

  cursor: ${({ onClick }) => (!!onClick ? "pointer" : "")};
`;

export default memo(Flex);

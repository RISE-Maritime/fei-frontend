import React, { memo } from "react";
import styled from "styled-components/macro";
import { Property } from "csstype";

type BaseProps = {
  align?: Property.AlignItems;
  justify?: Property.JustifyContent;
  gap?: Property.Gap;
  column?: boolean;
  wrap?: boolean;
  onClick?: () => void;
  reverse?: boolean;
};

type Props = BaseProps & {
  children?: React.ReactNode;
};

const Flex = React.forwardRef<HTMLDivElement, Props>(
  ({ children, wrap, ...props }, forwardedRef) => {
    return (
      <StyledFlex $wrap={wrap} ref={forwardedRef} {...props}>
        {children}
      </StyledFlex>
    );
  }
);

const StyledFlex = styled.div<Omit<BaseProps, "wrap"> & { $wrap?: boolean }>`
  display: flex;
  flex-direction: ${({ column, reverse }) =>
    column
      ? reverse
        ? "column-revernse"
        : "column"
      : reverse
      ? "row-reverse"
      : "row"};
  align-items: ${({ align }) => align ?? ""};
  justify-content: ${({ justify }) => justify ?? ""};
  gap: ${({ gap }) => gap ?? ""};
  flex-wrap: ${({ $wrap }) => ($wrap ? "wrap" : "")};
  cursor: ${({ onClick }) => (!!onClick ? "pointer" : "")};
`;

export default memo(Flex);

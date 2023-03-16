import React, { memo } from "react";
import styled from "styled-components/macro";
import { Property } from "csstype";

type BaseProps = {
  columnsTemplate?: Property.GridTemplateColumns;
  rowsTemplate?: Property.GridTemplateRows;
  gap?: Property.Gap;
};

type Props = BaseProps & {
  children: React.ReactNode;
};

const Grid: React.FC<Props> = ({ children, ...props }) => {
  return <StyledGrid {...props}>{children}</StyledGrid>;
};

const StyledGrid = styled.div<BaseProps>`
  display: grid;
  grid-template-columns: ${({ columnsTemplate }) => columnsTemplate ?? ""};
  grid-template-rows: ${({ rowsTemplate }) => rowsTemplate ?? ""};
  gap: ${({ gap }) => gap ?? ""};
`;

export default memo(Grid);

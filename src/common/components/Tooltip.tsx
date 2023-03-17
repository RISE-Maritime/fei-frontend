import React from "react";
import styled from "styled-components/macro";
import * as RadixTooltip from "@radix-ui/react-tooltip";

type Props = {
  children: React.ReactNode;
  tooltip: string;
};

const Tooltip: React.FC<Props> = ({ children, tooltip }) => {
  return (
    <TooltipProvider>
      <TooltipRoot>
        <TooltipTrigger>{children}</TooltipTrigger>
        <TooltipPortal>
          <TooltipContent>{tooltip}</TooltipContent>
        </TooltipPortal>
      </TooltipRoot>
    </TooltipProvider>
  );
};

const TooltipProvider = styled(RadixTooltip.Provider)``;
const TooltipRoot = styled(RadixTooltip.Root)``;
const TooltipTrigger = styled(RadixTooltip.Trigger)`
  all: unset;
`;
const TooltipPortal = styled(RadixTooltip.Portal)``;
const TooltipContent = styled(RadixTooltip.Content)`
  z-index: 1010;
`;
const TooltipArrow = styled(RadixTooltip.Arrow)``;

export default Tooltip;

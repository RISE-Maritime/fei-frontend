import React from "react";
import styled from "styled-components/macro";
import * as RadixPopover from "@radix-ui/react-popover";

type Props = {
  trigger: React.ReactNode;
  children: React.ReactNode;
  side?: "bottom" | "top" | "left" | "right";
  align?: "end" | "start" | "center";
  modal?: boolean;
};

const Popover: React.FC<Props> = ({
  trigger,
  children,
  side,
  align,
  modal,
}) => {
  return (
    <PopoverRoot modal={modal}>
      <div>
        <PopoverTrigger asChild>{trigger}</PopoverTrigger>
        <PopoverAnchor>
          <div style={{ width: 0 }} />
        </PopoverAnchor>
      </div>
      <PopoverPortal>
        <PopoverContent sideOffset={4} align={align} side={side}>
          {children}
          <PopoverArrow />
        </PopoverContent>
      </PopoverPortal>
    </PopoverRoot>
  );
};

const PopoverRoot = styled(RadixPopover.Root)``;
const PopoverTrigger = styled(RadixPopover.Trigger)`
  /* background-color: unset;
  border: unset;
  margin: unset;
  padding: unset; */
`;
const PopoverAnchor = styled(RadixPopover.Anchor)`
  opacity: 0;
  display: fixed;
  right: 0;
  /* display: none; */
`;
const PopoverPortal = styled(RadixPopover.Portal)``;
const PopoverContent = styled(RadixPopover.Content)`
  border-radius: 4px;
  padding: ${({ theme }) => theme.spacing.md};
  background-color: white;
  box-shadow: hsl(206 22% 7% / 35%) 0px 10px 38px -10px,
    hsl(206 22% 7% / 20%) 0px 10px 20px -15px;
  animation-duration: 400ms;
  animation-timing-function: cubic-bezier(0.16, 1, 0.3, 1);
  will-change: transform, opacity;
  z-index: 1005;
`;
// const PopoverClose = styled(RadixPopover.Close)``;
const PopoverArrow = styled(RadixPopover.Arrow)`
  fill: white;
  box-shadow: hsl(206 22% 7% / 35%) 0px 10px 38px -10px,
    hsl(206 22% 7% / 20%) 0px 10px 20px -15px;
`;

export default Popover;

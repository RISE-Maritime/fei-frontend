import React from "react";
import styled from "styled-components/macro";
import * as RadixPopover from "@radix-ui/react-popover";

type Props = {
  trigger: React.ReactNode;
  children: React.ReactNode;
  side?: "bottom" | "top" | "left" | "right";
  align?: "end" | "start" | "center";
  modal?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
};

const Popover: React.FC<Props> = ({
  trigger,
  children,
  side,
  align,
  modal,
  open,
  onOpenChange,
}) => {
  return (
    <PopoverRoot modal={modal} open={open} onOpenChange={onOpenChange}>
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
const PopoverTrigger = styled(RadixPopover.Trigger)``;
const PopoverAnchor = styled(RadixPopover.Anchor)`
  opacity: 0;
  display: fixed;
  right: 0;
`;
const PopoverPortal = styled(RadixPopover.Portal)``;
const PopoverContent = styled(RadixPopover.Content)`
  border-radius: ${({ theme }) => theme.spacing.xxs};
  padding: ${({ theme }) => theme.spacing.md};
  background-color: ${({ theme }) => theme.colors.white};
  box-shadow: hsl(206 22% 7% / 35%) 0px 10px 38px -10px,
    hsl(206 22% 7% / 20%) 0px 10px 20px -15px;
  z-index: ${({ theme }) => theme.zIndex.popover};
`;
const PopoverArrow = styled(RadixPopover.Arrow)`
  fill: ${({ theme }) => theme.colors.white};
  box-shadow: hsl(206 22% 7% / 35%) 0px 10px 38px -10px,
    hsl(206 22% 7% / 20%) 0px 10px 20px -15px;
`;

export default Popover;

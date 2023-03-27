import React, { useCallback, useState } from "react";
import styled, { keyframes } from "styled-components/macro";
import * as RadixDialog from "@radix-ui/react-dialog";
import Icon from "./Icon";
import { faBars, faChevronLeft } from "@fortawesome/free-solid-svg-icons";

type Props = {
  children: React.ReactNode;
  parentRef: React.RefObject<any>;
  defaultOpen?: boolean;
};

const Drawer: React.FC<Props> = ({
  children,
  parentRef,
  defaultOpen = false,
}) => {
  const [open, setOpen] = useState(defaultOpen);

  const onOpenChange = useCallback((newOpen: boolean) => {
    setOpen(newOpen);
  }, []);

  const onInteractOutside = useCallback((e: any) => e.preventDefault(), []);

  return (
    <DialogRoot open={open} onOpenChange={onOpenChange} modal={false}>
      <DialogTrigger aria-hidden={open} aria-label="Open functions">
        <Icon size="lg" icon={faBars} />
      </DialogTrigger>
      <DialogPortal container={parentRef.current}>
        <DialogOverlay />
        <DialogContent onInteractOutside={onInteractOutside}>
          <DialogClose aria-label="Close">
            <Icon size="lg" icon={faChevronLeft} />
          </DialogClose>
          {children}
        </DialogContent>
      </DialogPortal>
    </DialogRoot>
  );
};

const DialogRoot = styled(RadixDialog.Root)``;

const DialogTrigger = styled(RadixDialog.Trigger)`
  position: absolute;
  display: flex;
  justify-content: center;
  min-width: ${({ theme }) => theme.spacing.xl};
  padding: ${({ theme }) => theme.spacing.default};
  border: none;
  background-color: ${({ theme }) => theme.colors.white};
  cursor: pointer;
  z-index: ${({ theme }) => theme.zIndex.drawer};

  &[data-state="open"] {
    display: none;
  }
`;

const DialogPortal = styled(RadixDialog.Portal)``;

const DialogOverlay = styled(RadixDialog.Overlay)`
  position: "absolute";
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
`;

const fadeIn = keyframes({
  from: { opacity: "0" },
  to: { opacity: "1" },
});

const fadeOut = keyframes({
  from: { opacity: "1" },
  to: { opacity: "0" },
});

const DialogContent = styled(RadixDialog.Content)`
  position: absolute;
  top: 0;
  left: 0;
  bottom: 0;
  overflow-y: auto;
  width: 350px;
  background-color: ${({ theme }) => theme.colors.white};
  box-shadow: 0 0 3px 0 rgba(34, 34, 34, 0.25);
  z-index: ${({ theme }) => theme.zIndex.drawer};

  &[data-state="open"] {
    animation: ${fadeIn} 250ms 0ms cubic-bezier(0.22, 1, 0.36, 1);
  }

  &[data-state="closed"] {
    animation: ${fadeOut} 250ms 0ms cubic-bezier(0.22, 1, 0.36, 1);
  }
`;

const DialogClose = styled(RadixDialog.Close)`
  display: flex;
  padding: ${({ theme }) => theme.spacing.default};
  margin-left: auto;
  background-color: transparent;
  border: none;
  cursor: pointer;
`;

export default Drawer;

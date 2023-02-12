import React from "react";
import styled from "styled-components";
import * as RadixDialog from "@radix-ui/react-dialog";

type Props = {
  trigger?: React.ReactNode;
  title: string;
  children: React.ReactNode;
  logo?: React.ReactNode;
};

const Dialog: React.FC<Props> = ({ trigger, children, title, logo }) => {
  return (
    <DialogRoot>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogPortal>
        <DialogOverlay />
        <DialogContent>
          {logo && <LogoContainer>{logo}</LogoContainer>}
          <DialogTitle>{title}</DialogTitle>
          {children}
        </DialogContent>
      </DialogPortal>
    </DialogRoot>
  );
};

const DialogRoot = styled(RadixDialog.Root)``;
const DialogTrigger = styled(RadixDialog.Trigger)``;
const DialogPortal = styled(RadixDialog.Portal)``;
const DialogOverlay = styled(RadixDialog.Overlay)`
  background-color: rgba(0, 0, 0, 0.6);
  position: fixed;
  inset: 0;
  animation: overlayShow 150ms cubic-bezier(0.16, 1, 0.3, 1);
  background-color: rgba(34, 34, 34, 0.3);
`;
const DialogContent = styled(RadixDialog.Content)`
  background-color: white;
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  max-height: 85vh;
  padding: 32px;
  animation: contentShow 150ms cubic-bezier(0.16, 1, 0.3, 1);
`;
const DialogTitle = styled(RadixDialog.Title)`
  font-family: Lato;
  font-size: 24px;
  font-weight: bold;
  letter-spacing: 0;
  line-height: 26px;
`;
const DialogDescription = styled(RadixDialog.Description)``;
const DialogClose = styled(RadixDialog.Close)``;

const LogoContainer = styled.div`
  display: block;
`;

export default Dialog;

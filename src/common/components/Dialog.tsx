import React from "react";
import styled from "styled-components";
import * as RadixDialog from "@radix-ui/react-dialog";

type Props = {
  trigger?: React.ReactNode;
};

const Dialog: React.FC<Props> = ({ trigger }) => {
  return (
    <DialogRoot>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogPortal>
        <DialogOverlay />
        <DialogContent>
          <DialogTitle>Test title, hejsan svejsan</DialogTitle>
          <DialogDescription>
            Det här var ju en väldigt fin dialog
          </DialogDescription>
          <DialogClose asChild>Testar med en close</DialogClose>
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
`;
const DialogContent = styled(RadixDialog.Content)`
  background-color: white;
  border-radius: 6px;
  box-shadow: hsl(206 22% 7% / 35%) 0px 10px 38px -10px,
    hsl(206 22% 7% / 20%) 0px 10px 20px -15px;
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 90vw;
  max-width: 450px;
  max-height: 85vh;
  padding: 25px;
  animation: contentShow 150ms cubic-bezier(0.16, 1, 0.3, 1);
`;
const DialogTitle = styled(RadixDialog.Title)``;
const DialogDescription = styled(RadixDialog.Description)``;
const DialogClose = styled(RadixDialog.Close)``;

export default Dialog;

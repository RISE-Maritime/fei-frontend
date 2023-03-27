import React from "react";
import styled from "styled-components/macro";
import * as RadixSelect from "@radix-ui/react-select";
import { Icon } from "../components";
import { faChevronDown } from "@fortawesome/free-solid-svg-icons";

export type SelectItemProp = {
  name: string;
  key: string;
};

type Props = {
  items: SelectItemProp[];
  selectedItem: string | null | undefined;
  side?: "bottom" | "top" | "right" | "left";
  onChange: (value: string) => void;
  disabled?: boolean;
};

<<<<<<< HEAD
const Select: React.FC<Props> = ({ items, selectedItem, onChange, disabled = false }) => {
=======
const Select: React.FC<Props> = ({ items, selectedItem, side, onChange }) => {
>>>>>>> 61cb73f08e055c4ffd6231aeaea6722fa88bb9b5
  return (
    <SelectRoot value={selectedItem ?? undefined} onValueChange={onChange} disabled={disabled} >
      <SelectTrigger>
        <SelectValue />
        <SelectIcon>
          <Icon icon={faChevronDown} size="sm" />
        </SelectIcon>
      </SelectTrigger>
      <SelectPortal>
        <SelectContent
          position={side != null ? "popper" : undefined}
          side={side}
        >
          <SelectViewPort>
            {items.map((item) => {
              return (
                <SelectItem key={item.key} value={item.key}>
                  <SelectItemText>{item.name}</SelectItemText>
                </SelectItem>
              );
            })}
          </SelectViewPort>
        </SelectContent>
      </SelectPortal>
    </SelectRoot>
  );
};

const SelectRoot = styled(RadixSelect.Root)`
`;
const SelectTrigger = styled(RadixSelect.Trigger)`
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  font-family: ${({ theme }) => theme.text.input.fontFamily};
  font-size: ${({ theme }) => theme.text.input.fontSize};
  border: ${({ theme }) => theme.text.input.border};
  border-radius: ${({ theme }) => theme.spacing.xxs};
  background-color: ${({ theme }) => theme.colors.white};
  line-height: ${({ theme }) => theme.text.input.lineHeight};
  padding: ${({ theme }) => theme.spacing.xs};
  color: ${({ theme }) => theme.text.input.color};
  width: 100%;
  min-height: 42px;

  > span:first-child {
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  }

  &[data-disabled] {
    background-color: ${({ theme }) => theme.colors.greyLightest};
  }
  
 
`;

const SelectValue = styled(RadixSelect.Value)``;
const SelectIcon = styled(RadixSelect.Icon)``;
const SelectPortal = styled(RadixSelect.Portal)``;
const SelectContent = styled(RadixSelect.Content)`
  background-color: ${({ theme }) => theme.colors.white};
  box-shadow: 0 0 3px 0 rgba(34, 34, 34, 0.25);
  width: var(--radix-select-trigger-width);
  z-index: ${({ theme }) => theme.zIndex.popover};
`;


const SelectViewPort = styled(RadixSelect.Viewport)`

`;

const SelectItem = styled(RadixSelect.Item)`
  font-family: ${({ theme }) => theme.text.input.fontFamily};
  font-size: ${({ theme }) => theme.text.input.fontSize};
  background-color: transparent;
  line-height: ${({ theme }) => theme.text.input.lineHeight};
  padding: ${({ theme }) => theme.spacing.xs};
  color: ${({ theme }) => theme.text.input.color};
  user-select: none; // RadixUI fix for selecting elements behind the popover on click

  &[data-state="checked"] {
    background-color: ${({ theme }) => theme.colors.greyLightest};
  }

  &[data-highlighted] {
    outline: none;
    background-color: ${({ theme }) => theme.colors.greyLightest};
    cursor: pointer;
  }



  :hover {
    background-color: ${({ theme }) => theme.colors.greyLightest};
    cursor: pointer;
  }
`;

const SelectItemText = styled(RadixSelect.ItemText)``;

export default Select;

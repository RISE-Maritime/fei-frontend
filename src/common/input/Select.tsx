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
  onChange: (value: string) => void;
};

const Select: React.FC<Props> = ({ items, selectedItem, onChange }) => {
  return (
    <SelectRoot value={selectedItem ?? undefined} onValueChange={onChange}>
      <SelectTrigger>
        <SelectValue />
        <SelectIcon>
          <Icon icon={faChevronDown} />
        </SelectIcon>
      </SelectTrigger>

      <SelectPortal>
        <SelectContent>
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

const SelectRoot = styled(RadixSelect.Root)``;
const SelectTrigger = styled(RadixSelect.Trigger)`
  display: inline-flex;
  align-items: center;
  justify-content: space-between;

  font-family: ${({ theme }) => theme.text.input.fontFamily};
  font-size: ${({ theme }) => theme.text.input.fontSize};
  border: ${({ theme }) => theme.text.input.border};
  background-color: transparent;
  letter-spacing: ${({ theme }) => theme.text.input.letterSpacing};
  line-height: ${({ theme }) => theme.text.input.lineHeight};
  padding: ${({ theme }) => theme.spacing.xs};
  color: ${({ theme }) => theme.text.input.color};
  width: 100%;
  box-sizing: border-box;
  min-height: 40px;
`;
const SelectValue = styled(RadixSelect.Value)``;
const SelectIcon = styled(RadixSelect.Icon)``;
const SelectPortal = styled(RadixSelect.Portal)``;
const SelectContent = styled(RadixSelect.Content)`
  padding: ${({ theme }) => theme.spacing.sm};
  background-color: ${({ theme }) => theme.colors.white};
  z-index: 1001;
  box-shadow: 0 0 3px 0 rgba(34, 34, 34, 0.25);
  box-sizing: border-box;
`;
const SelectViewPort = styled(RadixSelect.Viewport)`
  padding: 5px;
`;
const SelectItem = styled(RadixSelect.Item)`
  font-family: ${({ theme }) => theme.text.input.fontFamily};
  font-size: ${({ theme }) => theme.text.input.fontSize};
  background-color: transparent;
  letter-spacing: ${({ theme }) => theme.text.input.letterSpacing};
  line-height: ${({ theme }) => theme.text.input.lineHeight};
  padding: ${({ theme }) => theme.spacing.xs};
  color: ${({ theme }) => theme.text.input.color};
  user-select: none; // RadixUI fix for selecting elements behind the popover on click
  &[data-state="checked"] {
    background-color: ${({ theme }) => theme.colors.greyLightest};
    filter: brightness(70%);
  }
  &:hover {
    background-color: ${({ theme }) => theme.colors.greyLightest};
    filter: brightness(90%);
    cursor: pointer;
  }
`;
const SelectItemText = styled(RadixSelect.ItemText)``;
// const SelectItemIndicator = styled(RadixSelect.ItemIndicator)``;

export default Select;

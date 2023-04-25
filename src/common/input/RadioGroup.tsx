import React from "react";
import * as RadixRadioGroup from "@radix-ui/react-radio-group";
import styled from "styled-components/macro";

export type RadioGroupItemProp = {
  label: string;
  key: string;
};

type Props = {
  items: RadioGroupItemProp[];
  defaultValue?: string;
  value?: string;
  disabled?: boolean;
  onValueChange?: (newValue: string) => void;
};

const RadioGroup: React.FC<Props> = ({ items, ...props }) => {
  return (
    <RadioGroupRoot {...props}>
      {items.map((item) => {
        return (
          <ItemContainer key={item.key}>
            <RadioGroupItem id={item.key} value={item.key}>
              <RadioGroupIndicator>
                <SelectedDot />
              </RadioGroupIndicator>
            </RadioGroupItem>
            <RadioGroupLabel htmlFor={item.key}>{item.label}</RadioGroupLabel>
          </ItemContainer>
        );
      })}
    </RadioGroupRoot>
  );
};

const ItemContainer = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.xs};
  cursor: pointer;
`;

const SelectedDot = styled.span`
  border-radius: 100%;
  background-color: ${({ theme }) => theme.colors.primary};
  height: ${({ theme }) => theme.spacing.sm};
  width: ${({ theme }) => theme.spacing.sm};
`;

const RadioGroupRoot = styled(RadixRadioGroup.Root)`
  display: flex;
  flex: 1 1 auto;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.md};
`;

const RadioGroupItem = styled(RadixRadioGroup.Item)`
  all: unset;
  width: ${({ theme }) => theme.spacing.default};
  height: ${({ theme }) => theme.spacing.default};
  border-radius: 100%;
  color: ${({ theme }) => theme.colors.primary};
  border: 1px solid ${({ theme }) => theme.colors.primary};

  &[disabled] {
    cursor: not-allowed;

    + label {
      cursor: not-allowed;
    }
  }
`;

const RadioGroupIndicator = styled(RadixRadioGroup.Indicator)`
  display: flex;
  align-items: center;
  justify-content: center;
`;
const RadioGroupLabel = styled.label`
  text-transform: capitalize;
  font-family: ${({ theme }) => theme.text.label.fontFamily};
  font-size: ${({ theme }) => theme.text.label.fontSize};
  border: ${({ theme }) => theme.text.label.border};
  color: ${({ theme }) => theme.text.label.color};
  background-color: ${({ theme }) => theme.text.label.backgroundColor};
  line-height: ${({ theme }) => theme.text.label.lineHeight};
  cursor: pointer;
`;

export default RadioGroup;

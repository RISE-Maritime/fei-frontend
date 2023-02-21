import React, { memo } from "react";
import styled from "styled-components/macro";
import * as RadixAccordion from "@radix-ui/react-accordion";
import Icon from "./Icon";
import { faChevronDown } from "@fortawesome/free-solid-svg-icons";

type Props = {
  defaultOpen?: string[];
  items: AccordionItem[];
};

export type AccordionItem = {
  header: React.ReactNode;
  content: React.ReactNode;
  disabled?: boolean;
};

const MultipleAccordion: React.FC<Props> = ({ defaultOpen, items }) => {
  return (
    <AccordionRoot type="multiple" defaultValue={defaultOpen}>
      {items.map((item, i) => (
        <RadixAccordionItem
          disabled={item.disabled}
          key={i}
          value={i.toString()}
        >
          <AccordionHeader>
            <TriggerText>{item.header}</TriggerText>
            <AccordionTrigger aria-label="Toggle open">
              <Icon size="lg" icon={faChevronDown} />
            </AccordionTrigger>
          </AccordionHeader>
          <AccordionContent>{item.content}</AccordionContent>
        </RadixAccordionItem>
      ))}
    </AccordionRoot>
  );
};

const AccordionRoot = styled(RadixAccordion.Root)`
  &:last-child {
    border-bottom: 1px solid #c8c8c8;
  }
`;
const RadixAccordionItem = styled(RadixAccordion.Item)`
  padding: 19px 16px;
  border-top: 1px solid #c8c8c8;
`;
const AccordionHeader = styled(RadixAccordion.Header)`
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: unset;
  font-weight: unset;
  margin: 0;
`;
const AccordionTrigger = styled(RadixAccordion.Trigger)`
  font-family: Lato;
  letter-spacing: 0;
  line-height: 18px;
  background-color: transparent;
  border: none;
  cursor: pointer;

  transition: transform 200ms cubic-bezier(0.87, 0, 0.13, 1);
  &[data-state="open"] {
    transform: rotate(180deg);
  }
`;
const AccordionContent = styled(RadixAccordion.Content)``;

const TriggerText = styled.span`
  font-size: 18px;
`;

export default memo(MultipleAccordion);

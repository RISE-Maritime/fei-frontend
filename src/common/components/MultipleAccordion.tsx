import React, { memo } from "react";
import styled, { keyframes } from "styled-components/macro";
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

/* TODO: Not valid html
    Heading elements (TriggerText) are not allowed to contain block elements, such as divs
*/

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

const fadeIn = keyframes({
  from: { opacity: "0" },
  to: { opacity: "1" },
});

const fadeOut = keyframes({
  from: { opacity: "1" },
  to: { opacity: "0" },
});

const AccordionRoot = styled(RadixAccordion.Root)``;

const RadixAccordionItem = styled(RadixAccordion.Item)`
  padding: ${({ theme }) => theme.spacing.default};
  border-top: 1px solid ${({ theme }) => theme.colors.greyLight};

  &:last-child {
    border-bottom: 1px solid ${({ theme }) => theme.colors.greyLight};
  }
`;

const AccordionHeader = styled(RadixAccordion.Header)`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin: 0;
  font-weight: ${({ theme }) => theme.typography.fontWeightNormal};
`;

const AccordionTrigger = styled(RadixAccordion.Trigger)`
  background-color: transparent;
  border: none;
  cursor: pointer;
  transition: transform 200ms cubic-bezier(0.87, 0, 0.13, 1);

  &[data-state="open"] {
    transform: rotate(180deg);
  }
`;
const AccordionContent = styled(RadixAccordion.Content)`
  &[data-state="open"] {
    animation: ${fadeIn} 200ms 0ms cubic-bezier(0.22, 1, 0.36, 1);
  }

  &[data-state="closed"] {
    animation: ${fadeOut} 150ms 0ms cubic-bezier(0.22, 1, 0.36, 1);
  }
`;

const TriggerText = styled.span`
  font-size: ${({ theme }) => theme.typography.fontSizeM};
`;

export default memo(MultipleAccordion);

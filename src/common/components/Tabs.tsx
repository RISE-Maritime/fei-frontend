import React from "react";
import styled from "styled-components";
import * as RadixTabs from "@radix-ui/react-tabs";

type Props = {
  initialTab: number;
  headers: string[];
  children: React.ReactNode[];
};

const Tabs: React.FC<Props> = ({ children, headers, initialTab }) => {
  return (
    <TabsRoot defaultValue={initialTab.toString()}>
      <TabsList>
        {headers.map((h, i) => (
          <TabsTrigger key={`${h}-${i}`} value={i.toString()}>
            {h}
          </TabsTrigger>
        ))}
      </TabsList>
      {children.map((c, i) => (
        <TabsContent key={i} value={i.toString()}>
          {c}
        </TabsContent>
      ))}
    </TabsRoot>
  );
};

export default Tabs;

const TabsRoot = styled(RadixTabs.Root)``;
const TabsList = styled(RadixTabs.List)`
  border-bottom: 1px solid ${({ theme }) => theme.colors.dividers};
  display: flex;
  gap: ${({ theme }) => theme.spacing.default};
  margin-bottom: ${({ theme }) => theme.spacing.default};
`;
const TabsTrigger = styled(RadixTabs.Trigger)`
  border: none;
  text-transform: uppercase;
  background-color: transparent;
  font-size: ${({ theme }) => theme.text.tabHeaders.fontSize};
  color: ${({ theme }) => theme.text.tabHeaders.color};
  letter-spacing: 0;
  padding: ${({ theme }) => theme.spacing.xs} 0;

  &[data-state="active"] {
    font-weight: 700;
    color: ${({ theme }) => theme.colors.primary};
    border-bottom: 1px solid ${({ theme }) => theme.colors.primary};
  }
  cursor: pointer;
`;
const TabsContent = styled(RadixTabs.Content)``;

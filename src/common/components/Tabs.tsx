import React from "react";
import styled from "styled-components";
import * as RadixTabs from "@radix-ui/react-tabs";

type Props = {
  initialTab: number;
  tabListOnBottom?: boolean;
  headers: string[];
  children: React.ReactNode[];
};

const Tabs: React.FC<Props> = ({
  children,
  headers,
  initialTab,
  tabListOnBottom,
}) => {
  return (
    <TabsRoot defaultValue={initialTab.toString()}>
      {!tabListOnBottom && (
        <TabsList>
          {headers.map((h, i) => (
            <TabsTrigger value={i.toString()}>{h}</TabsTrigger>
          ))}
        </TabsList>
      )}
      {children.map((c, i) => (
        <TabsContent key={i} value={i.toString()}>
          {c}
        </TabsContent>
      ))}
      {tabListOnBottom && (
        <BottomTabsList>
          {headers.map((h, i) => (
            <TabsTrigger value={i.toString()}>{h}</TabsTrigger>
          ))}
        </BottomTabsList>
      )}
    </TabsRoot>
  );
};

export default Tabs;

const TabsRoot = styled(RadixTabs.Root)``;
const TabsList = styled(RadixTabs.List)``;
const BottomTabsList = styled(RadixTabs.List)`
  padding-top: 42px;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 24px;
`;
const TabsTrigger = styled(RadixTabs.Trigger)`
  border: none;
  font-family: Roboto mono;
  height: 35px;
  gap: 5px;
  background-color: transparent;
  font-size: 12px;
  &[data-state="active"] {
    font-weight: 700;
  }
  cursor: pointer;
`;
const TabsContent = styled(RadixTabs.Content)``;

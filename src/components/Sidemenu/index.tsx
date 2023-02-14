import React from "react";
import { useTranslation } from "react-i18next";
import styled from "styled-components";
import MultipleAccordion from "../../common/components/MultipleAccordion";
import Checkbox from "../../common/components/Checkbox";
import Drawer from "../../common/components/Drawer";
import { Flex } from "../../common/containers";
import Calculation from "./Calculation";
import Infrastructure from "./Infrastructure";
import Scenario from "./Scenario";

type Props = {
  parentRef: React.RefObject<any>;
};

const Sidemenu: React.FC<Props> = ({ parentRef }) => {
  const { t } = useTranslation();

  const items = [
    [t("sidemenu.infrastructure"), <Infrastructure />] as [
      string,
      React.ReactNode
    ],
    [t("sidemenu.scenario"), <Scenario />] as [string, React.ReactNode],
    [t("sidemenu.calculation"), <Calculation />] as [string, React.ReactNode],
  ].map(([label, content], i) => ({
    header: (
      <Checkbox
        defaultChecked={i === 0}
        label={label}
        id={`${label}-sidemenu-${i}`}
      />
    ),
    content,
  }));

  return (
    <StyledDrawer parentRef={parentRef} defaultOpen>
      <MultipleAccordion defaultOpen={["0"]} items={items} />
    </StyledDrawer>
  );
};

const StyledDrawer = styled(Drawer)`
  position: absolute;
  top: 0;
  left: 0;
`;

export default Sidemenu;

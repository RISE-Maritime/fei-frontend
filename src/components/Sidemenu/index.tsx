import React, { memo, useMemo } from "react"
import { useTranslation } from "react-i18next"
import styled from "styled-components"
import MultipleAccordion from "../../common/components/MultipleAccordion"
import Checkbox from "../../common/input/Checkbox"
import Drawer from "../../common/components/Drawer"
import Installations from "../../features/infrastructure/components/Installations"
import Scenario from "../../features/scenario/components/Scenario"
import useActiveFunctions from "./useActiveFunctions"
import CalculationInput from "../../features/calculation/Components/CalculationInput"
import Version from "./Version"

type Props = {
  parentRef: React.RefObject<any>
}

const Sidemenu: React.FC<Props> = ({ parentRef }) => {
  const { toggleIndexActive, isIndexActive } = useActiveFunctions()
  const { t } = useTranslation()

  const items = useMemo(
    () =>
      [
        [t("sidemenu.infrastructure"), <Installations />] as [
          string,
          React.ReactNode
        ],
        [t("sidemenu.scenario"), <Scenario />] as [string, React.ReactNode],
        [t("sidemenu.calculation"), <CalculationInput />] as [
          string,
          React.ReactNode
        ],
      ].map(([label, content], i) => ({
        header: (
          <Checkbox
            defaultChecked={i === 0}
            checked={isIndexActive(i)}
            onCheckedChange={() => toggleIndexActive(i)}
            label={label}
            id={`${label}-sidemenu-${i}`}
          />
        ),
        content,
      })),
    [isIndexActive, t, toggleIndexActive]
  )

  return (
    <StyledDrawer parentRef={parentRef} defaultOpen>
      <StyledMultipleAccordion defaultOpen={["0"]} items={items} />
      <Version />
    </StyledDrawer>
  )
}

const StyledDrawer = styled(Drawer)`
  position: absolute;
  top: 0;
  left: 0;
`

const StyledMultipleAccordion = styled(MultipleAccordion)`
  max-width: 45px;
`

export default memo(Sidemenu)

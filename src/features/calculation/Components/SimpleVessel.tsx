import React from "react";
import { ENGINE_FUEL_TYPES } from "../model/vesselInformation";
import { CalculationVessel } from "../types/calculationTypes";
import { Flex, Grid } from "../../../common/containers";
import Label from "../../../common/input/Label";
import { useTranslation } from "react-i18next";
import { Input, Select } from "../../../common/input";
import styled from "styled-components/macro";
import { Header } from "../../../common/text";
import { Button } from "../../../common/buttons";
import inputComplete from "../utils/inputComplete";

interface Props {
  data: Partial<CalculationVessel>;
  enabled: boolean;
  updateData: (
    key: keyof CalculationVessel,
    value: any,
    number?: boolean
  ) => void;
  overrideVesselInformation: (vesselInfo: Partial<CalculationVessel>) => void;
  setActiveTab: (tabIndex: number) => void;
  onCancel: () => void;
}

const SimpleVessel: React.FC<Props> = ({
  data,
  updateData,
  enabled,
  setActiveTab,
  onCancel,
}) => {
  const { t } = useTranslation();

  const engineFuelTypeTranslations = new Map([
    ["HFO", t("calculationInput.engineFuelTypes.HFO")],
    ["MDO", t("calculationInput.engineFuelTypes.MDO")],
    ["MeOH", t("calculationInput.engineFuelTypes.MeOH")],
    ["LNG", t("calculationInput.engineFuelTypes.LNG")],
  ]);

  const { simpleDone } = inputComplete(true, data);

  return (
    <div>
      <Header type="h2">{t("simpleVessel.heading")}</Header>
      <StyledGrid columnsTemplate="1fr" gap="default">
        <Label label={t("simpleVessel.fuelTypeLabel")}>
          <Select
            side="bottom"
            items={ENGINE_FUEL_TYPES.map((type) => ({
              key: type,
              name:
                engineFuelTypeTranslations.get(type) ?? "Missing translation",
            }))}
            selectedItem={data.propulsion_engine_fuel_type}
            onChange={(newType) =>
              updateData("propulsion_engine_fuel_type", newType)
            }
          />
        </Label>
        <Label label={t("simpleVessel.averageFuelConsumptionLabel")}>
          <Input
            unit={"m3/nm"}
            type="number"
            value={data.average_fuel_consumption_lpnm ?? ""}
            onChange={(e) =>
              updateData(
                "average_fuel_consumption_lpnm",
                parseFloat(e.target.value),
                true
              )
            }
          />
        </Label>
        <Label label={t("simpleVessel.installedEnginePowerLabel")}>
          <Input
            unit={"kW"}
            type="number"
            value={data.propulsion_power_kw ?? ""}
            onChange={(e) =>
              updateData(
                "propulsion_power_kw",
                parseFloat(e.target.value),
                true
              )
            }
          />
        </Label>
      </StyledGrid>
      <Flex align="center" justify="space-between">
        <Button variant="cancel" onClick={onCancel}>
          {t("actions.cancel")}
        </Button>
        <Button
          variant="primary"
          onClick={() => setActiveTab(1)}
          disabled={!simpleDone}
        >
          {t("calculationInput.nextTab")}
        </Button>
      </Flex>
    </div>
  );
};

const StyledGrid = styled(Grid)`
  margin-top: ${({ theme }) => theme.spacing.default};

  &:not(:last-child) {
    margin-bottom: ${({ theme }) => theme.spacing.md};
  }
`;

export default SimpleVessel;

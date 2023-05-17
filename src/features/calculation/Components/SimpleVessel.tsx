import React from "react";
import { ENGINE_FUEL_TYPES } from "../model/vesselInformation";
import { CalculationVessel } from "../types/calculationTypes";
import { Grid } from "../../../common/containers";
import Label from "../../../common/input/Label";
import { useTranslation } from "react-i18next";
import { Input, Select } from "../../../common/input";
import styled from "styled-components/macro";
import { Header } from "../../../common/text";

interface Props {
  data: Partial<CalculationVessel>;
  enabled: boolean;
  updateData: (key: keyof CalculationVessel, value: any) => void;
  overrideVesselInformation: (vesselInfo: Partial<CalculationVessel>) => void;
}

const SimpleVessel: React.FC<Props> = ({ data, updateData, enabled }) => {
  const { t } = useTranslation();

  const engineFuelTypeTranslations = new Map([
    ["HFO", t("calculationInput.engineFuelTypes.HFO")],
    ["MDO", t("calculationInput.engineFuelTypes.MDO")],
    ["MeOH", t("calculationInput.engineFuelTypes.MeOH")],
    ["LNG", t("calculationInput.engineFuelTypes.LNG")],
  ]);

  return (
    <div>
      <Header type="h2">Ange energianvändning</Header>
      <StyledGrid columnsTemplate="1fr" gap="default">
        <Label label={t("calculationInput.propulsion.fuelType")}>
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
        <Label label="Genomsnittlig bränsleförbrukning">
          <Input
            unit={"m3/nm"}
            type="number"
            value={data.average_fuel_consumption_lpnm ?? ""}
            onChange={(e) =>
              updateData(
                "average_fuel_consumption_lpnm",
                parseFloat(e.target.value)
              )
            }
          />
        </Label>
        <Label label="Installerad effekt">
          <Input
            unit={"kW"}
            type="number"
            value={data.propulsion_power_kw ?? ""}
            onChange={(e) =>
              updateData("propulsion_power_kw", parseFloat(e.target.value))
            }
          />
        </Label>
      </StyledGrid>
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

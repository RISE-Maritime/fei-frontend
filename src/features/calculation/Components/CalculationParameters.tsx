import React, { useContext } from "react";
import { Grid } from "../../../common/containers";
import Label from "../../../common/input/Label";
import { useTranslation } from "react-i18next";
import { Input } from "../../../common/input";
import styled from "styled-components/macro";
import { Explanation, Header } from "../../../common/text";
import { CalculationContext } from "../contexts/CalculationHandler";
import { ReferenceValues } from "../types/calculationTypes";

interface Props {}

const CaclculationParameters: React.FC<Props> = () => {
  const { t } = useTranslation();
  const { referenceValues, onSetReferenceValue } =
    useContext(CalculationContext);

  const onUpdate =
    (key: keyof ReferenceValues) =>
    (e: React.ChangeEvent<HTMLInputElement>) => {
      onSetReferenceValue(key, parseFloat(e.target.value));
    };

  return (
    <div>
      <div style={{ paddingBottom: "16px" }}>
        <Header type="h2">Alternativ drivlina</Header>
        <Explanation>Ändra beräkningsparameterar lorem ipsum</Explanation>
      </div>

      <Header type="h2">Fuel cell</Header>
      <StyledGrid columnsTemplate="50% 1fr" gap="default">
        <Label
          label="Fuel cell efficiency"
          tooltip={t("calculationInput.vessel.draftTooltip")}
        >
          <Input
            type="number"
            unit="%"
            value={referenceValues?.reference_fuel_cell_efficiency_pct ?? ""}
            onChange={onUpdate("reference_fuel_cell_efficiency_pct")}
          />
        </Label>
        <Label
          label={t("calculationResult.power")}
          tooltip={t("calculationInput.vessel.draftTooltip")}
        >
          <Input
            type="number"
            unit="kW"
            value={referenceValues?.reference_fuel_cell_power_kw ?? ""}
            onChange={onUpdate("reference_fuel_cell_power_kw")}
          />
        </Label>
        <Label
          label={t("calculationResult.volume")}
          tooltip={t("calculationInput.vessel.draftTooltip")}
        >
          <Input
            type="number"
            unit="m3"
            value={referenceValues?.reference_fuel_cell_volume_m3 ?? ""}
            onChange={onUpdate("reference_fuel_cell_volume_m3")}
          />
        </Label>
        <Label
          label={t("calculationResult.weight")}
          tooltip={t("calculationInput.vessel.draftTooltip")}
        >
          <Input
            type="number"
            unit="kg"
            value={referenceValues?.reference_fuel_cell_weight_kg ?? ""}
            onChange={onUpdate("reference_fuel_cell_weight_kg")}
          />
        </Label>
      </StyledGrid>

      <Header type="h2">Battery pack</Header>
      <StyledGrid columnsTemplate="50% 1fr" gap="default">
        <Label
          label={t("calculationResult.volume")}
          tooltip={t("calculationInput.vessel.draftTooltip")}
        >
          <Input
            type="number"
            unit="m3"
            value={referenceValues?.reference_battery_pack_volume_m3 ?? ""}
            onChange={onUpdate("reference_battery_pack_volume_m3")}
          />
        </Label>
        <Label
          label="Capacity"
          tooltip={t("calculationInput.vessel.draftTooltip")}
        >
          <Input
            type="number"
            unit="kwH"
            value={referenceValues?.reference_battery_pack_capacity_kwh ?? ""}
            onChange={onUpdate("reference_battery_pack_capacity_kwh")}
          />
        </Label>
        <Label
          label="Depth of discharge"
          tooltip={t("calculationInput.vessel.draftTooltip")}
        >
          <Input
            type="number"
            unit="%"
            value={
              referenceValues?.reference_battery_pack_depth_of_discharge_pct ??
              ""
            }
            onChange={onUpdate("reference_battery_pack_depth_of_discharge_pct")}
          />
        </Label>

        <Label
          label={t("calculationResult.weight")}
          tooltip={t("calculationInput.vessel.draftTooltip")}
        >
          <Input
            type="number"
            unit="kg"
            value={referenceValues?.reference_battery_pack_weight_kg ?? ""}
            onChange={onUpdate("reference_battery_pack_weight_kg")}
          />
        </Label>
      </StyledGrid>

      <Header type="h2">Hydrogen gas tank</Header>
      <StyledGrid columnsTemplate="50% 1fr" gap="default">
        <Label
          label={t("calculationResult.volume")}
          tooltip={t("calculationInput.vessel.draftTooltip")}
        >
          <Input
            type="number"
            unit="m3"
            value={referenceValues?.reference_hydrogen_gas_tank_volume_m3 ?? ""}
            onChange={onUpdate("reference_hydrogen_gas_tank_volume_m3")}
          />
        </Label>
        <Label
          label="Capacity"
          tooltip={t("calculationInput.vessel.draftTooltip")}
        >
          <Input
            type="number"
            unit="kg"
            value={
              referenceValues?.reference_hydrogen_gas_tank_capacity_kg ?? ""
            }
            onChange={onUpdate("reference_hydrogen_gas_tank_capacity_kg")}
          />
        </Label>
        <Label
          label="Weight"
          tooltip={t("calculationInput.vessel.draftTooltip")}
        >
          <Input
            type="number"
            unit="kg"
            value={referenceValues?.reference_hydrogen_gas_tank_weight_kg ?? ""}
            onChange={onUpdate("reference_hydrogen_gas_tank_weight_kg")}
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

export default CaclculationParameters;

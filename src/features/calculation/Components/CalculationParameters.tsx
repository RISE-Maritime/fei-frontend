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
      <div style={{ paddingBottom: "1rem" }}>
        <Header type="h2">{t("calculationParameters.heading")}</Header>
        <Explanation>{t("calculationParameters.explanation")}</Explanation>
      </div>

      <Header type="h2">{t("calculationParameters.fuelCell.heading")}</Header>
      <StyledGrid columnsTemplate="50% 1fr" gap="default">
        <Label
          label={t("calculationParameters.fuelCell.fuelCellEfficiencyLabel")}
          tooltip={t(
            "calculationParameters.fuelCell.fuelCellEfficiencyTooltip"
          )}
        >
          <Input
            type="number"
            unit="%"
            value={referenceValues?.reference_fuel_cell_efficiency_pct ?? ""}
            onChange={onUpdate("reference_fuel_cell_efficiency_pct")}
          />
        </Label>
        <Label
          label={t("calculationParameters.fuelCell.installedPowerLabel")}
          tooltip={t("calculationParameters.fuelCell.installedPowerTooltip")}
        >
          <Input
            type="number"
            unit="kW"
            value={referenceValues?.reference_fuel_cell_power_kw ?? ""}
            onChange={onUpdate("reference_fuel_cell_power_kw")}
          />
        </Label>
        <Label
          label={t("calculationParameters.volumeLabel")}
          tooltip={t("calculationParameters.fuelCell.volumeTooltip")}
        >
          <Input
            type="number"
            unit="m3"
            value={referenceValues?.reference_fuel_cell_volume_m3 ?? ""}
            onChange={onUpdate("reference_fuel_cell_volume_m3")}
          />
        </Label>
        <Label
          label={t("calculationParameters.weightLabel")}
          tooltip={t("calculationParameters.fuelCell.weightTooltip")}
        >
          <Input
            type="number"
            unit="kg"
            value={referenceValues?.reference_fuel_cell_weight_kg ?? ""}
            onChange={onUpdate("reference_fuel_cell_weight_kg")}
          />
        </Label>
      </StyledGrid>

      <Header type="h2">
        {t("calculationParameters.batterySystem.heading")}
      </Header>
      <StyledGrid columnsTemplate="50% 1fr" gap="default">
        <Label
          label={t("calculationParameters.volumeLabel")}
          tooltip={t("calculationParameters.batterySystem.volumeTooltip")}
        >
          <Input
            type="number"
            unit="m3"
            value={referenceValues?.reference_battery_pack_volume_m3 ?? ""}
            onChange={onUpdate("reference_battery_pack_volume_m3")}
          />
        </Label>
        <Label
          label={t("calculationParameters.capacityLabel")}
          tooltip={t("calculationParameters.batterySystem.capacityTooltip")}
        >
          <Input
            type="number"
            unit="kWh"
            value={referenceValues?.reference_battery_pack_capacity_kwh ?? ""}
            onChange={onUpdate("reference_battery_pack_capacity_kwh")}
          />
        </Label>
        <Label
          label={t("calculationParameters.batterySystem.depthOfDischargeLabel")}
          tooltip={t(
            "calculationParameters.batterySystem.depthOfDischargeTooltip"
          )}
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
          label={t("calculationParameters.weightLabel")}
          tooltip={t("calculationParameters.batterySystem.weightTooltip")}
        >
          <Input
            type="number"
            unit="kg"
            value={referenceValues?.reference_battery_pack_weight_kg ?? ""}
            onChange={onUpdate("reference_battery_pack_weight_kg")}
          />
        </Label>
      </StyledGrid>

      <Header type="h2">
        {t("calculationParameters.hydrogenStorageTank.heading")}
      </Header>
      <StyledGrid columnsTemplate="50% 1fr" gap="default">
        <Label
          label={t("calculationParameters.volumeLabel")}
          tooltip={t("calculationParameters.hydrogenStorageTank.volumeTooltip")}
        >
          <Input
            type="number"
            unit="m3"
            value={referenceValues?.reference_hydrogen_gas_tank_volume_m3 ?? ""}
            onChange={onUpdate("reference_hydrogen_gas_tank_volume_m3")}
          />
        </Label>
        <Label
          label={t("calculationParameters.hydrogenStorageTank.capacityLabel")}
          tooltip={t(
            "calculationParameters.hydrogenStorageTank.capacityTooltip"
          )}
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
          label={t("calculationParameters.weightLabel")}
          tooltip={t("calculationParameters.hydrogenStorageTank.weightTooltip")}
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

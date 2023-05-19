import React, { useContext } from "react";
import { Flex, Grid } from "../../../common/containers";
import Label from "../../../common/input/Label";
import { useTranslation } from "react-i18next";
import { Input } from "../../../common/input";
import styled from "styled-components/macro";
import { Explanation, Header } from "../../../common/text";
import { Icon } from "../../../common/components";
import { CalculationContext } from "../contexts/CalculationHandler";

interface Props {}

// reference_fuel_cell_volume_m3: number;
// reference_fuel_cell_weight_kg: number;
// reference_fuel_cell_power_kw: number;
// reference_fuel_cell_efficiency_pct: number;
// reference_battery_pack_volume_m3: number;
// reference_battery_pack_weight_kg: number;
// reference_battery_pack_capacity_kwh: number;
// reference_battery_pack_depth_of_discharge_pct: number;
// reference_hydrogen_gas_tank_volume_m3: number;
// reference_hydrogen_gas_tank_capacity_kg: number;
// reference_hydrogen_gas_tank_weight_kg: number;

const CaclculationParameters: React.FC<Props> = ({}) => {
  const { t } = useTranslation();
  const { referenceValues } = useContext(CalculationContext);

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
            onChange={(e) => console.log("I am change")}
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
            onChange={(e) => console.log("I am change")}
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
            onChange={(e) => console.log("I am change")}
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
            onChange={(e) => console.log("I am change")}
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
            onChange={(e) => console.log("I am change")}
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
            onChange={(e) => console.log("I am change")}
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
            onChange={(e) => console.log("I am change")}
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
            onChange={(e) => console.log("I am change")}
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
            onChange={(e) => console.log("I am change")}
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
            onChange={(e) => console.log("I am change")}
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
            onChange={(e) => console.log("I am change")}
          />
        </Label>
      </StyledGrid>

      {/* <div>
        <Header type="h3">Batteri</Header>
        <StyledGrid columnsTemplate="50% 1fr" gap="default">
          <Label
            label={t("calculationInput.vessel.size")}
            tooltip={t("calculationInput.vessel.sizeTooltip")}
          >
            <Input
              unit="missing"
              //type="number"
              //value={data.size ?? ""}
              //onChange={(e) => updateData("size", parseFloat(e.target.value))}
            />
          </Label>
        </StyledGrid>
      </div>

      <div>
        <Header type="h3">Bränsleceller</Header>
        <StyledGrid columnsTemplate="50% 1fr" gap="default">
          <Label
            label={t("calculationInput.vessel.size")}
            tooltip={t("calculationInput.vessel.sizeTooltip")}
          >
            <Input
              unit="missing"
              //type="number"
              //value={data.size ?? ""}
              //onChange={(e) => updateData("size", parseFloat(e.target.value))}
            />
          </Label>
        </StyledGrid>
      </div> */}
    </div>
  );
};

const FullWidth = styled.div`
  grid-column-start: span 2;
`;

const StyledGrid = styled(Grid)`
  margin-top: ${({ theme }) => theme.spacing.default};

  &:not(:last-child) {
    margin-bottom: ${({ theme }) => theme.spacing.md};
  }
`;

const WarningIcon = styled(Icon)`
  color: ${({ theme }) => theme.colors.warning};
`;

export default CaclculationParameters;

import React, { useContext } from "react";
import {
  ENGINE_AGE,
  ENGINE_FUEL_TYPES,
  ENGINE_TYPES,
  UNIT_PER_VESSEL_TYPE,
  VESSEL_TYPE,
} from "../model/vesselInformation";
import { CalculationVessel } from "../types/calculationTypes";
import { Flex, Grid } from "../../../common/containers";
import Label from "../../../common/input/Label";
import { useTranslation } from "react-i18next";
import { Checkbox, Input, RadioGroup, Select } from "../../../common/input";
import styled from "styled-components/macro";
import { Explanation, Header } from "../../../common/text";
import SaveMenu, { LocalSubHeader } from "./SaveMenu";
import { getFromLocalStorage } from "../utils/calculationLocalStorage";
import { CalculationNameContext } from "../contexts/CalculationNameHandler";
import { Icon } from "../../../common/components";
import { faExclamationCircle } from "@fortawesome/free-solid-svg-icons";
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

const Vessel: React.FC<Props> = ({
  data,
  updateData,
  enabled,
  overrideVesselInformation,
  setActiveTab,
  onCancel,
}) => {
  const { t } = useTranslation();

  const { savedVesselName, setSavedVesselName } = useContext(
    CalculationNameContext
  );

  /*
  const vesselTypeTranslations = new Map(
    Object.entries({
      bulk_carrier: t("calculationInput.vesselType.bulkcarrier"),
      chemical_tanker: t("calculationInput.vesselType.chemicaltanker"),
      container: t("calculationInput.vesselType.container"),
      general_cargo: t("calculationInput.vesselType.generalcargo"),
      liquified_gas_tanker: t("calculationInput.vesselType.liquifiedgastanker"),
      oil_tanker: t("calculationInput.vesselType.oiltanker"),
      other_liquids_tanker: t("calculationInput.vesselType.otherliquidstanker"),
      "ferry-pax": t("calculationInput.vesselType.ferry-pax"),
      cruise: t("calculationInput.vesselType.cruise"),
      "ferry-ropax": t("calculationInput.vesselType.ferry-ropax"),
      refrigerated_cargo: t("calculationInput.vesselType.refrigeratedcargo"),
      roro: t("calculationInput.vesselType.roro"),
      vehicle: t("calculationInput.vesselType.vehicle"),
      yacht: t("calculationInput.vesselType.yacht"),
      "miscellaneous-fishing": t(
        "calculationInput.vesselType.miscellaneous-fishing"
      ),
      "service-tug": t("calculationInput.vesselType.service-tug"),
      offshore: t("calculationInput.vesselType.offshore"),
      "service-other": t("calculationInput.vesselType.service-other"),
      "miscellaneous-other": t(
        "calculationInput.vesselType.miscellaneous-other"
      ),
    })
  )
  */

  const vesselTypeTranslations = new Map(
    Object.entries({
      yacht: t("calculationInput.vesselType.yacht"),
      "miscellaneous-fishing": t(
        "calculationInput.vesselType.miscellaneous-fishing"
      ),
      "service-other": t("calculationInput.vesselType.service-other"),
      "miscellaneous-other": t(
        "calculationInput.vesselType.miscellaneous-other"
      ),
    })
  );

  const engineTypeTranslations = new Map([
    ["SSD", t("calculationInput.engineType.SSD")],
    ["MSD", t("calculationInput.engineType.MSD")],
    ["HSD", t("calculationInput.engineType.HSD")],
    ["LNG-Otto-MS", t("calculationInput.engineType.LNG-Otto-MS")],
    ["LBSI", t("calculationInput.engineType.LBSI")],
    ["gas_turbine", t("calculationInput.engineType.gas_turbine")],
    ["steam_turbine", t("calculationInput.engineType.steam_turbine")],
  ]);

  const engineAgeTranslations = new Map([
    ["before_1984", t("calculationInput.engineAge.before_1984")],
    ["1984-2000", t("calculationInput.engineAge.1984-2000")],
    ["after_2000", t("calculationInput.engineAge.after_2000")],
  ]);

  const engineFuelTypeTranslations = new Map([
    ["HFO", t("calculationInput.engineFuelTypes.HFO")],
    ["MDO", t("calculationInput.engineFuelTypes.MDO")],
    ["MeOH", t("calculationInput.engineFuelTypes.MeOH")],
    ["LNG", t("calculationInput.engineFuelTypes.LNG")],
  ]);

  const onOpenVessel = (name: string) => {
    const vessel = getFromLocalStorage("vessel", name);
    overrideVesselInformation(vessel);
    setSavedVesselName(name);
  };

  const onSaveVessel = (name: string) => {
    setSavedVesselName(name);
  };

  const clearSavedName = (name: string) => {
    if (name === savedVesselName) {
      setSavedVesselName("");
    }
  };

  const { fullCalculationDone } = inputComplete(false, data);

  return (
    <div>
      {/* VESSEL */}
      <Flex justify="space-between" align="top">
        <Flex column align="flex-start" gap="xs">
          <Header type="h2">{t("calculationInput.vessel.header")}</Header>
          {savedVesselName && (
            <>
              <LocalSubHeader>{savedVesselName}</LocalSubHeader>
              <Explanation>
                <Flex align="center" gap="sm">
                  <WarningIcon icon={faExclamationCircle} />
                  {t("calculationInput.saveWarning")}
                </Flex>
              </Explanation>
            </>
          )}
        </Flex>
        <SaveMenu
          onSave={onSaveVessel}
          type="vessel"
          vesselData={data}
          onOpen={onOpenVessel}
          storedName={savedVesselName}
          onDelete={clearSavedName}
        />
      </Flex>
      <StyledGrid columnsTemplate="50% 1fr" gap="default">
        <Label label={t("calculationInput.vessel.type")}>
          <Select
            side="bottom"
            items={VESSEL_TYPE.flatMap((category) =>
              category.types.flatMap((type) => ({
                name: vesselTypeTranslations.get(type) ?? "Translation missing",
                key: type,
              }))
            )}
            selectedItem={data.type ?? null}
            onChange={(value) => updateData("type", value)}
          />
        </Label>
        <Label
          label={t("calculationInput.vessel.size")}
          tooltip={t("calculationInput.vessel.sizeTooltip")}
        >
          <Input
            unit={UNIT_PER_VESSEL_TYPE[data.type ?? "missing"]}
            disabled={!data.type}
            type="number"
            value={data.size ?? ""}
            onChange={(e) =>
              updateData("size", parseFloat(e.target.value), true)
            }
          />
        </Label>
        <Label
          label={t("calculationInput.vessel.length")}
          tooltip={t("calculationInput.vessel.lengthTooltip")}
        >
          <Input
            value={data.length ?? ""}
            onChange={(e) =>
              updateData("length", parseFloat(e.target.value), true)
            }
            type="number"
            unit="m"
          />
        </Label>
        <Label label={t("calculationInput.vessel.beam")}>
          <Input
            value={data.beam ?? ""}
            onChange={(e) =>
              updateData("beam", parseFloat(e.target.value), true)
            }
            type="number"
            unit="m"
          />
        </Label>
        <Label
          label={t("calculationInput.vessel.speed")}
          tooltip={t("calculationInput.vessel.speedTooltip")}
        >
          <Input
            value={data.design_speed ?? ""}
            onChange={(e) =>
              updateData("design_speed", parseFloat(e.target.value), true)
            }
            type="number"
            unit="kn"
          />
        </Label>
        <Label
          label={t("calculationInput.vessel.draft")}
          tooltip={t("calculationInput.vessel.draftTooltip")}
        >
          <Input
            type="number"
            unit="m"
            value={data.design_draft ?? ""}
            onChange={(e) =>
              updateData("design_draft", parseFloat(e.target.value), true)
            }
          />
        </Label>
        <FullWidth>
          <Checkbox
            id="vessel-double-sided"
            label={t("calculationInput.vessel.doubleSided")}
            checked={data.double_ended ?? false}
            onCheckedChange={(checked) => updateData("double_ended", checked)}
          />
        </FullWidth>
      </StyledGrid>

      {/* ENGINE */}
      <Header type="h2">{t("calculationInput.propulsion.header")}</Header>
      <StyledGrid columnsTemplate="50% 1fr" gap="default">
        <Label label={t("calculationInput.propulsion.type")}>
          <Select
            side="bottom"
            items={ENGINE_TYPES.map((type) => ({
              key: type,
              name: engineTypeTranslations.get(type) ?? "Missing translation",
            }))}
            selectedItem={data.propulsion_engine_type}
            onChange={(newSelected) =>
              updateData("propulsion_engine_type", newSelected)
            }
          />
        </Label>
        <Label label={t("calculationInput.propulsion.count")}>
          <RadioGroup
            value={data.number_of_propulsion_engines?.toString()}
            onValueChange={(newValue) =>
              updateData("number_of_propulsion_engines", parseInt(newValue))
            }
            items={[
              { key: "1", label: "1" },
              { key: "2", label: "2" },
            ]}
          />
        </Label>
        <Label
          label={t("calculationInput.propulsion.power")}
          tooltip={t("calculationInput.propulsion.powerTooltip")}
        >
          <Input
            value={data.propulsion_engine_power ?? ""}
            onChange={(e) =>
              updateData(
                "propulsion_engine_power",
                parseFloat(e.target.value),
                true
              )
            }
            type="number"
            unit="kW"
          />
        </Label>
        <Label label={t("calculationInput.propulsion.age")}>
          <Select
            side="bottom"
            items={ENGINE_AGE.map((age) => ({
              key: age,
              name: engineAgeTranslations.get(age) ?? "Missing translation",
            }))}
            selectedItem={data.propulsion_engine_age}
            onChange={(newAge) => updateData("propulsion_engine_age", newAge)}
          />
        </Label>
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
      </StyledGrid>
      <Flex align="center" justify="space-between">
        <Button variant="cancel" onClick={onCancel}>
          {t("actions.cancel")}
        </Button>
        <Button
          disabled={!fullCalculationDone}
          variant="primary"
          onClick={() => setActiveTab(1)}
        >
          {t("calculationInput.nextTab")}
        </Button>
      </Flex>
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

export default Vessel;

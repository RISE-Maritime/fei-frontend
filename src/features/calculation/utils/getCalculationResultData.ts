import { TFunction } from "i18next";

export type Output = Array<{
  header: string | null;
  values: Array<{
    label: string;
    value: number;
    unit?: string;
    decimals?: number;
    tooltip?: string;
  }>;
}>;

export const getGasHydrogenResult = (
  lastWsMessage: any,
  t: TFunction<"translation", undefined, "translation">
) => {
  const outputGasHydrogen: Output = [
    {
      header: t("calculationResult.summation"),
      values: [
        {
          label: t("calculationResult.totalWeight"),
          value: lastWsMessage[0].total_weight_kg,
          unit: "kg",
          decimals: 0,
          tooltip: t("calculationResult.tooltips.totalWeight"),
        },
        {
          label: t("calculationResult.totalVolume"),
          value: lastWsMessage[0].total_volume_m3,
          unit: "m³",
          decimals: 1,
          tooltip: t("calculationResult.tooltips.totalVolume"),
        },
        {
          label: t("calculationResult.draftChange"),
          value: lastWsMessage[0].change_in_draft_m,
          decimals: 1,
          unit: "m",
          tooltip: t("calculationResult.tooltips.draftChange"),
        },
      ],
    },
    {
      header: t("calculationResult.electricalEngines"),
      values: [
        // {
        //   label: t("calculationResult.engineCount"),
        //   value:
        //     lastWsMessage[0].details?.electrical_engines?.number_of_engines,
        //   unit: "",
        //   decimals: 0,
        // },
        {
          label: t("calculationResult.power"),
          value: lastWsMessage[0].details?.electrical_engines?.power_kw,
          unit: "kW",
          decimals: 0,
          tooltip: t("calculationResult.tooltips.powerPerEngine"),
        },
        {
          label: t("calculationResult.volume"),
          value: lastWsMessage[0].details?.electrical_engines?.volume_m3,
          unit: "m³",
          decimals: 1,
        },
        {
          label: t("calculationResult.weight"),
          value: lastWsMessage[0].details?.electrical_engines?.weight_kg,
          unit: "kg",
          decimals: 0,
        },
      ],
    },
    {
      header: t("calculationResult.fuelcellSystem"),
      values: [
        {
          label: t("calculationResult.power"),
          value: lastWsMessage[0].details?.fuel_cell_system?.power_kw,
          unit: "kW",
          decimals: 0,
          tooltip: t("calculationResult.tooltips.power"),
        },
        {
          label: t("calculationResult.volume"),
          value: lastWsMessage[0].details?.fuel_cell_system?.volume_m3,
          unit: "m³",
          decimals: 1,
        },
        {
          label: t("calculationResult.weight"),
          value: lastWsMessage[0].details?.fuel_cell_system?.weight_kg,
          unit: "kg",
          decimals: 0,
        },
      ],
    },
    {
      header: t("calculationResult.gastanks"),
      values: [
        {
          label: t("calculationResult.capacity"),
          value: lastWsMessage[0].details?.gas_tanks?.capacity_kg,
          unit: "kg",
          decimals: 0,
          tooltip: t("calculationResult.tooltips.capacity"),
        },
        {
          label: t("calculationResult.volume"),
          value: lastWsMessage[0].details?.gas_tanks?.volume_m3,
          unit: "m³",
          decimals: 1,
          tooltip: t("calculationResult.tooltips.volume"),
        },
        {
          label: t("calculationResult.weight"),
          value: lastWsMessage[0].details?.gas_tanks?.weight_kg,
          unit: "kg",
          decimals: 0,
          tooltip: t("calculationResult.tooltips.weight"),
        },
      ],
    },
    {
      header: t("calculationResult.hydrogenHeading"),
      values: [
        {
          label: t("calculationResult.weight"),
          value: lastWsMessage[0].details?.hydrogen?.weight_kg,
          unit: "kg",
          decimals: 0,
        },
      ],
    },
  ];

  return outputGasHydrogen;
};

export const getBatteryResult = (
  lastWsMessage: any,
  t: TFunction<"translation", undefined, "translation">
) => {
  const outputBattery: Output = [
    {
      header: t("calculationResult.summation"),
      values: [
        {
          label: t("calculationResult.totalWeight"),
          value: lastWsMessage[1].total_weight_kg,
          decimals: 0,
          unit: "kg",
          tooltip: t("calculationResult.tooltips.totalWeightElectricity"),
        },
        {
          label: t("calculationResult.totalVolume"),
          value: lastWsMessage[1].total_volume_m3,
          decimals: 1,
          unit: "m³",
          tooltip: t("calculationResult.tooltips.totalVolumeElectricity"),
        },
        {
          label: t("calculationResult.draftChange"),
          value: lastWsMessage[1].change_in_draft_m,
          decimals: 1,
          unit: "m",
          tooltip: t("calculationResult.tooltips.draftChange"),
        },
      ],
    },
    {
      header: t("calculationResult.electricalEngines"),
      values: [
        // {
        //   label: t("calculationResult.engineCount"),
        //   value:
        //     lastWsMessage[1].details?.electrical_engines?.number_of_engines,
        //   decimals: 0,
        //   unit: "st",
        // },
        {
          label: t("calculationResult.power"),
          value: lastWsMessage[1].details?.electrical_engines?.power_kw,
          decimals: 0,
          unit: "kW",
          tooltip: t("calculationResult.tooltips.powerPerEngine"),
        },
        {
          label: t("calculationResult.volume"),
          value: lastWsMessage[1].details?.electrical_engines?.volume_m3,
          decimals: 1,
          unit: "m³",
        },
        {
          label: t("calculationResult.weight"),
          value: lastWsMessage[1].details?.electrical_engines?.weight_kg,
          decimals: 0,
          unit: "kg",
        },
      ],
    },
    {
      header: t("calculationResult.batterySystem"),
      values: [
        {
          label: t("calculationResult.capacity"),
          value: lastWsMessage[1].details?.battery_packs?.capacity_kwh,
          decimals: 0,
          unit: "kWh",
          tooltip: t("calculationResult.tooltips.capacityElectricity"),
        },
        {
          label: t("calculationResult.volume"),
          value: lastWsMessage[1].details?.battery_packs?.volume_m3,
          decimals: 1,
          unit: "m³",
        },
        {
          label: t("calculationResult.weight"),
          value: lastWsMessage[1].details?.battery_packs?.weight_kg,
          decimals: 0,
          unit: "kg",
        },
      ],
    },
  ];

  return outputBattery;
};

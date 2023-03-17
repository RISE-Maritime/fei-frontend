import { TFunction } from "i18next";

export type Output = Array<{
  header: string | null;
  values: Array<{
    label: string;
    value: number;
    unit?: string;
    decimals?: number;
  }>;
}>;

export const getGasHydrogenResult = (
  lastWsMessage: any,
  t: TFunction<"translation", undefined, "translation">
) => {
  const outputGasHydrogen: Output = [
    {
      header: "Summering",
      values: [
        {
          label: "Total vikt",
          value: lastWsMessage[0].total_weight_kg,
          unit: "kg",
          decimals: 0,
        },
        {
          label: "Total volym",
          value: lastWsMessage[0].total_volume_m3,
          unit: "m³",
          decimals: 1,
        },
        {
          label: "Ändring, djupgående",
          value: lastWsMessage[0].change_in_draft_m,
          decimals: 1,
          unit: "m",
        },
      ],
    },
    {
      header: "Elektriska motorer",
      values: [
        {
          label: "Antal motorer",
          value:
            lastWsMessage[0].details?.electrical_engines?.number_of_engines,
          unit: "",
          decimals: 0,
        },
        {
          label: "Kraft per motor",
          value:
            lastWsMessage[0].details?.electrical_engines?.power_per_engine_kW,
          unit: "kW",
          decimals: 0,
        },
        {
          label: "Volym per motor",
          value:
            lastWsMessage[0].details?.electrical_engines?.volume_per_engine_m3,
          unit: "m³",
          decimals: 1,
        },
        {
          label: "Vikt per motor",
          value:
            lastWsMessage[0].details?.electrical_engines?.weight_per_engine_kg,
          unit: "kg",
          decimals: 0,
        },
      ],
    },
    {
      header: "Bränslecell system",
      values: [
        {
          label: "Kraft",
          value: lastWsMessage[0].details?.fuel_cell_system?.power_kW,
          unit: "kW",
          decimals: 0,
        },
        {
          label: "Volym",
          value: lastWsMessage[0].details?.fuel_cell_system?.volume_m3,
          unit: "m³",
          decimals: 1,
        },
        {
          label: "Vikt",
          value: lastWsMessage[0].details?.fuel_cell_system?.weight_kg,
          unit: "kg",
          decimals: 0,
        },
      ],
    },
    {
      header: "Gastankar",
      values: [
        {
          label: "Kapacitet",
          value: lastWsMessage[0].details?.gas_tanks?.capacity_kg,
          unit: "kg",
          decimals: 0,
        },
        {
          label: "Volym",
          value: lastWsMessage[0].details?.gas_tanks?.volume_m3,
          unit: "m³",
          decimals: 1,
        },
        {
          label: "Vikt",
          value: lastWsMessage[0].details?.gas_tanks?.weight_kg,
          unit: "kg",
          decimals: 0,
        },
      ],
    },
    {
      header: "Vätgas",
      values: [
        {
          label: "Vikt",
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
      header: "Summering",
      values: [
        {
          label: "Total vikt",
          value: lastWsMessage[1].total_weight_kg,
          decimals: 0,
          unit: "kg",
        },
        {
          label: "Total volym",
          value: lastWsMessage[1].total_volume_m3,
          decimals: 1,
          unit: "m³",
        },
        {
          label: "Ändring, djupgående",
          value: lastWsMessage[1].change_in_draft_m,
          decimals: 1,
          unit: "m",
        },
      ],
    },
    {
      header: "Elektriska motorer",
      values: [
        {
          label: "Antal motorer",
          value:
            lastWsMessage[1].details?.electrical_engines?.number_of_engines,
          decimals: 0,
          unit: "st",
        },
        {
          label: "Kraft per motor",
          value:
            lastWsMessage[1].details?.electrical_engines?.power_per_engine_kW,
          decimals: 0,
          unit: "kW",
        },
        {
          label: "Volym per motor",
          value:
            lastWsMessage[1].details?.electrical_engines?.volume_per_engine_m3,
          decimals: 1,
          unit: "m³",
        },
        {
          label: "Vikt per motor",
          value:
            lastWsMessage[1].details?.electrical_engines?.weight_per_engine_kg,
          decimals: 0,
          unit: "kg",
        },
      ],
    },
    {
      header: "Batterisystem",
      values: [
        {
          label: "Vikt",
          value: lastWsMessage[1].details?.battery_system?.weight_kg,
          decimals: 0,
          unit: "kg",
        },
        {
          label: "Volym",
          value: lastWsMessage[1].details?.battery_system?.volume_m3,
          decimals: 1,
          unit: "m³",
        },
        {
          label: "Kapacitet",
          value: lastWsMessage[1].details?.battery_system?.capacity_kWh,
          decimals: 0,
          unit: "kWh",
        },
      ],
    },
  ];

  return outputBattery;
};

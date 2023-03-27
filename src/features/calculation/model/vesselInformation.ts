export const ENGINE_TYPES = [
  "SSD",
  "MSD",
  "HSD",
  "LNG-Otto-MS",
  "LBSI",
  "gas_turbine",
  "steam_turbine",
];

export const ENGINE_AGE = ["before_1984", "1984-2000", "after_2000"];
export const ENGINE_FUEL_TYPES = ["HFO", "MDO", "MeOH", "LNG"];

export const UNIT_PER_VESSEL_TYPE = {
  bulk_carrier: "DWT",
  chemical_tanker: "DWT",
  container: "DWT",
  general_cargo: "DWT",
  liquified_gas_tanker: "CBM",
  oil_tanker: "DWT",
  other_liquids_tanker: "DWT",
  "ferry-pax": "GT",
  cruise: "GT",
  "ferry-ropax": "GT",
  refrigerated_cargo: "DWT",
  roro: "DWT",
  vehicle: "NC",
  yacht: "GT",
  "miscellaneous-fishing": "GT",
  "service-tug": "GT",
  offshore: "GT",
  "service-other": "GT",
  "miscellaneous-other": "GT",
  missing: undefined,
};

/*
export const VESSEL_TYPE = [
  {
    label: "Cargo carrying transport ships",
    types: [
      "bulk_carrier",
      "chemical_tanker",
      "container",
      "general_cargo",
      "liquified_gas_tanker",
      "oil_tanker",
      "other_liquids_tanker",
      "ferry-pax",
      "cruise",
      "ferry-ropax",
      "refrigerated_cargo",
      "roro",
      "vehicle",
    ],
  },
  {
    label: "None merchant",
    types: ["yacht", "miscellaneous-fishing"],
  },
  {
    label: "Arbetsfartyg",
    types: ["service-tug", "offshore", "service-other"],
  },
  {
    label: "Icke sjögående handelsfartyg",
    types: ["miscellaneous-other"],
  },
];
*/

export const VESSEL_TYPE = [
  {
    label: "None merchant",
    types: ["yacht", "service-other", "miscellaneous-fishing", "miscellaneous-other"],
  },
];

export const ENGINE_TYPES = [
  {
    key: "SSD",
    short: "Slow-Speed Diesel",
  },
  {
    key: "MSD",
    short: "Medium-Speed Diesel",
  },
  {
    key: "HSD",
    short: "High-Speed Diesel",
  },
  {
    key: "LNG-Otto-MS",
    short: "Four-stroke, medium speed",
  },
  {
    key: "LBSI",
    short: "LNG engines by Rolls-Royce/Bergen",
  },
  {
    key: "gas_turbine",
    short: "Gas turbine",
  },
  {
    key: "steam_turbine",
    short: "Steam turbine",
  },
];

export const ENGINE_AGE = [
  {
    key: "before_1984",
    short: "Innan 1984",
  },
  { key: "1984-2000", short: "Mellan 1984 och 2000" },
  { key: "after_2000", short: "Efter 2000" },
];

export const ENGINE_FUEL_TYPES = [
  { key: "HFO", short: "Heavy Fuel Oil" },
  { key: "MDO", short: "Marine Diesel Oil" },
  { key: "MeOH", short: "Methanol" },
  { key: "LNG", short: "Liquid Natural Gas" },
];

export const VESSEL_TYPE = [
  {
    label: "Cargo carrying transport ships",
    types: [
      { key: "bulk_carrier", short: "Bulkfartyg", unit: "DWT" },
      { key: "chemical_tanker", short: "Kemikalietanker", unit: "DWT" },
      { key: "container", short: "Container", unit: "TEU" },
      { key: "general_cargo", short: "Allmänt gods", unit: "DWT" },
      { key: "liquified_gas_tanker", short: "Flytande gas", unit: "CBM" },
      { key: "oil_tanker", short: "Oljetanker", unit: "DWT" },
      { key: "other_liquids_tanker", short: "Andra vätskor", unit: "DWT" },
      { key: "ferry-pax", short: "Passagerarfärja", unit: "GT" },
      { key: "cruise", short: "Kryssningsfartyg", unit: "GT" },
      { key: "ferry-ropax", short: "Ro-pax", unit: "GT" },
      { key: "refrigerated_cargo", short: "Kyllast", unit: "DWT" },
      { key: "roro", short: "RoRo", unit: "DWT" },
      { key: "vehicle", short: "Fordon", unit: "NC" },
    ],
  },
  {
    label: "None merchant",
    types: [
      { key: "yacht", short: "Yacht", unit: "GT" },
      { key: "miscellaneous-fishing", short: "Diverse, fiske", unit: "GT" },
    ],
  },
  {
    label: "Arbetsfartyg",
    types: [
      { key: "service-tug", short: "Bogserbåt", unit: "GT" },
      { key: "offshore", short: "Offshore", unit: "GT" },
      { key: "service-other", short: "Service, annat", unit: "GT" },
    ],
  },
  {
    label: "Icke sjögående handelsfartyg",
    types: [
      { key: "miscellaneous-other", short: "Diverse, annat", unit: "GT" },
    ],
  },
];

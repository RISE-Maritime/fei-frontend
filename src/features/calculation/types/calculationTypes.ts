export interface CalculationVessel {
  length: number;
  beam: number;
  design_speed: number;
  design_draft: number;
  number_of_propulsion_engines: number;
  double_ended: boolean;
  propulsion_engine_power: number;
  propulsion_engine_type:
    | "SSD"
    | "MSD"
    | "HSD"
    | "LNG-Otto-MS"
    | "LBSI"
    | "gas_turbine"
    | "steam_turbine";
  propulsion_engine_age: "before_1984" | "1984-2000" | "after_2000";
  propulsion_engine_fuel_type: "HFO" | "MDO" | "MeOH" | "LNG";
  type:
    | "bulk_carrier"
    | "chemical_tanker"
    | "container"
    | "general_cargo"
    | "liquified_gas_tanker"
    | "oil_tanker"
    | "other_liquids_tanker"
    | "ferry-pax"
    | "cruise"
    | "ferry-ropax"
    | "refrigerated_cargo"
    | "roro"
    | "vehicle"
    | "yacht"
    | "miscellaneous-fishing"
    | "service-tug"
    | "offshore"
    | "service-other"
    | "miscellaneous-other";
  size: number;
  average_fuel_consumption_lpnm: number;
  propulsion_power_kw: number;
}

export interface VoyageData {
  time_at_berth: number;
  time_anchored: number;
}

export interface VoyageLeg {
  length: number;
  depth: number;
  speed: number;
}

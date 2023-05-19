import { useEffect } from "react";
import { useWebSocket } from "react-use-websocket/dist/lib/use-websocket";
import { getWsBaseUrl } from "../../../util/proxy";
import { CalculationVessel, VoyageLeg } from "../types/calculationTypes";

const DEFAULT_REFERENCE_VALUES = {
  reference_fuel_cell_volume_m3: 0.73 * 0.9 * 2.2,
  reference_fuel_cell_weight_kg: 1070,
  reference_fuel_cell_power_kw: 185,
  reference_fuel_cell_efficiency_pct: 45,
  reference_battery_pack_volume_m3: 2.241 * 0.865 * 0.738,
  reference_battery_pack_weight_kg: 1628,
  reference_battery_pack_capacity_kwh: 124,
  reference_battery_pack_depth_of_discharge_pct: 80,
  reference_hydrogen_gas_tank_volume_m3: 1.033,
  reference_hydrogen_gas_tank_capacity_kg: 18.4,
  reference_hydrogen_gas_tank_weight_kg: 272,
};

const useCetoWebsocket = (
  vesselInformation: Partial<CalculationVessel>,
  voyage: Array<Partial<VoyageLeg>>,
  simple?: boolean
) => {
  const { sendMessage, lastMessage } = useWebSocket(
    `${getWsBaseUrl()}/api/ceto_ws`
  );

  const simpleDone =
    simple &&
    vesselInformation.average_fuel_consumption_lpnm != null &&
    vesselInformation.propulsion_engine_fuel_type != null &&
    vesselInformation.propulsion_power_kw &&
    voyage.length > 0 &&
    voyage.every((leg) => leg.length != null);
  const fullCalculationDone =
    !simple &&
    !!vesselInformation.beam &&
    !!vesselInformation.design_draft &&
    !!vesselInformation.design_speed &&
    voyage.length > 0 &&
    voyage.every(
      (leg) => leg.depth != null && leg.length != null && leg.speed != null
    );

  useEffect(() => {
    if (!simpleDone && !fullCalculationDone) return;
    // TODO: Don't ask all the time?... check if we have a completely filled in form
    const json = simple
      ? {
          function: "suggest_alternative_energy_systems_simple",
          average_fuel_consumption_lpnm:
            vesselInformation.average_fuel_consumption_lpnm,
          propulsion_engine_fuel_type:
            vesselInformation.propulsion_engine_fuel_type,
          propulsion_power_kw: vesselInformation.propulsion_power_kw,
          total_voyage_length_nm: voyage.reduce(
            (acc, curr) => (curr.length ?? 0) + acc,
            0
          ),
          reference_values: DEFAULT_REFERENCE_VALUES,
        }
      : {
          function: "suggest_alternative_energy_systems",
          vessel_data: {
            ...vesselInformation,
            double_ended: vesselInformation.double_ended ?? false,
          },
          voyage_profile: {
            time_at_berth: 0.0001,
            time_anchored: 0.0001,
            legs_manoeuvring: voyage
              .filter((leg) => (leg.speed ?? 6) < 5)
              .map((leg) => [leg.length, leg.speed, leg.depth]),
            legs_at_sea: voyage
              .filter((leg) => (leg.speed ?? 4) >= 5)
              .map((leg) => [leg.length, leg.speed, leg.depth]),
          },
          reference_values: DEFAULT_REFERENCE_VALUES,
        };
    sendMessage(JSON.stringify(json));
  }, [
    vesselInformation,
    voyage,
    sendMessage,
    simple,
    simpleDone,
    fullCalculationDone,
  ]);

  return {
    lastMessage: lastMessage?.data ? JSON.parse(lastMessage.data) : null,
    validMessage: Boolean(simpleDone || fullCalculationDone),
  };
};

export default useCetoWebsocket;

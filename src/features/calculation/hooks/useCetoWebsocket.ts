import { useEffect } from "react";
import { useWebSocket } from "react-use-websocket/dist/lib/use-websocket";
import { getWsBaseUrl } from "../../../util/proxy";
import {
  CalculationVessel,
  ReferenceValues,
  VoyageLeg,
} from "../types/calculationTypes";
import inputComplete from "../utils/inputComplete";

const useCetoWebsocket = (
  vesselInformation: Partial<CalculationVessel>,
  voyage: Array<Partial<VoyageLeg>>,
  referenceValues?: Partial<ReferenceValues>,
  simple?: boolean
) => {
  const { sendMessage, lastMessage } = useWebSocket(
    `${getWsBaseUrl()}/api/ceto_ws`
  );

  const { simpleDone, fullCalculationDone } = inputComplete(
    !!simple,
    vesselInformation,
    voyage
  );

  useEffect(() => {
    if (!simpleDone && !fullCalculationDone) return;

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
          reference_values: referenceValues,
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
          reference_values: referenceValues,
        };
    sendMessage(JSON.stringify(json));
  }, [
    vesselInformation,
    voyage,
    sendMessage,
    simple,
    simpleDone,
    fullCalculationDone,
    referenceValues,
  ]);

  return {
    lastMessage: lastMessage?.data ? JSON.parse(lastMessage.data) : null,
    validMessage: Boolean(simpleDone || fullCalculationDone),
  };
};

export default useCetoWebsocket;

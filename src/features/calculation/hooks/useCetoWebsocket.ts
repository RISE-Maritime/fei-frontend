import { useEffect } from "react";
import { useWebSocket } from "react-use-websocket/dist/lib/use-websocket";
import { getWsBaseUrl } from "../../../util/proxy";
import {
  CalculationVessel,
  VoyageData,
  VoyageLeg,
} from "../types/calculationTypes";

const useCetoWebsocket = (
  vesselInformation: Partial<CalculationVessel>,
  voyage: Array<Partial<VoyageLeg>>,
  voyageData: Partial<VoyageData>
) => {
  const { sendMessage, lastMessage } = useWebSocket(
    `${getWsBaseUrl()}/api/ceto_ws`
  );

  useEffect(() => {
    // TODO: Don't ask all the time?... check if we have a completely filled in form

    const json = {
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
    };
    sendMessage(JSON.stringify(json));
  }, [vesselInformation, voyage, sendMessage]);
  return {
    lastMessage: lastMessage?.data ? JSON.parse(lastMessage.data) : null,
  };
};

export default useCetoWebsocket;

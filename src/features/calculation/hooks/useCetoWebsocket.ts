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
  voyageData: Partial<VoyageData>,
  enabled: boolean
) => {
  const { sendMessage, lastMessage } = useWebSocket(
    `${getWsBaseUrl()}/api/ceto_ws`,
    {
      onOpen: () => console.log("websocket open"),
      onClose: () => console.log("websocket close"),
    }
  );

  useEffect(() => {
    if (
      Object.values(vesselInformation).some((val) => val == null) ||
      voyage.length <= 0 ||
      voyageData.time_anchored == null ||
      voyageData.time_at_berth == null ||
      voyage.some((leg) => Object.values(leg).some((val) => val == null))
    )
      return;

    const json = {
      function: "suggest_alternative_energy_systems",
      vessel_data: {
        ...vesselInformation,
      },
      voyage_profile: {
        ...voyageData,
        legs_manoeuvring: voyage
          .filter((leg) => (leg.speed ?? 6) < 5)
          .map((leg) => [leg.length, leg.speed, leg.depth]),
        legs_at_sea: voyage
          .filter((leg) => (leg.speed ?? 4) >= 5)
          .map((leg) => [leg.length, leg.speed, leg.depth]),
      },
    };
    sendMessage(JSON.stringify(json));
  }, [vesselInformation, voyage, voyageData, sendMessage, enabled]);

  return {
    lastMessage: lastMessage?.data ? JSON.parse(lastMessage.data) : null,
  };
};

export default useCetoWebsocket;

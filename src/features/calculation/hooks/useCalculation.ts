import { useCallback, useEffect, useState } from "react";
import {
  CalculationVessel,
  VoyageData,
  VoyageLeg,
} from "../types/calculationTypes";

const useCalculation = () => {
  const [voyageData, setVoyageData] = useState<Partial<VoyageData>>({});
  const [voyageLegs, setVoyageLegs] = useState<Array<Partial<VoyageLeg>>>([]);
  const [vesselInformation, setVesselInformation] = useState<
    Partial<CalculationVessel>
  >({
    number_of_propulsion_engines: 1,
  });
  const [editingVoyage, setEdititingVoyage] = useState(false);
  const [voyageByMap, setVoyageByMap] = useState(false);

  const onAddVoyageLeg = useCallback(
    (length?: number) => {
      setVoyageLegs((prev) => {
        const defaultDepth =
          prev[prev.length - 1]?.depth ?? vesselInformation.design_draft;
        const defaultSpeed =
          prev[prev.length - 1]?.speed ?? vesselInformation.design_speed;
        return [...prev, { length, depth: defaultDepth, speed: defaultSpeed }];
      });
    },
    [vesselInformation]
  );

  useEffect(() => {
    if (voyageLegs.length <= 0) {
      setVoyageByMap(false);
    }
  }, [voyageLegs]);

  const onSetVoyageInformation = useCallback(
    (index: number, updated: Partial<VoyageLeg>) => {
      setVoyageLegs((prev) => {
        const localRouteLegs = [...prev];
        localRouteLegs[index] = { ...localRouteLegs[index], ...updated };
        return localRouteLegs;
      });
    },
    []
  );

  const onRemoveVoyageLeg = useCallback((index: number) => {
    setVoyageLegs((prev) => {
      const localRouteLegs = [...prev];
      localRouteLegs.splice(index, 1);
      return localRouteLegs;
    });
  }, []);

  const onReplaceVoyageLegs = useCallback(
    (
      deleteAtIndex: number,
      deleteCount: number,
      replaceWith?: Partial<VoyageLeg>
    ) => {
      setVoyageLegs((prev) => {
        const copy = JSON.parse(JSON.stringify(prev));
        if (!!replaceWith) copy.splice(deleteAtIndex, deleteCount, replaceWith);
        else copy.splice(deleteAtIndex, deleteCount);

        return copy;
      });
    },
    []
  );

  const onSetVesselInformation = useCallback(
    (key: keyof CalculationVessel, value: any) => {
      setVesselInformation((prev) => ({ ...prev, [key]: value }));
    },
    []
  );

  const onSetVoyageData = useCallback(
    (key: keyof VoyageData, value: number) => {
      setVoyageData((prev) => ({ ...prev, [key]: value }));
    },
    []
  );

  const onSetEdititingVoyage = useCallback(
    (editing: boolean) => {
      if (editing) setVoyageByMap(editing);
      setEdititingVoyage(editing);
    },
    [setEdititingVoyage]
  );

  const clearVoyageLegs = useCallback(() => {
    setEdititingVoyage(false);
    setVoyageLegs([]);
  }, []);

  return {
    onAddVoyageLeg,
    onSetVoyageInformation,
    onRemoveVoyageLeg,
    onSetVesselInformation,
    onSetVoyageData,
    onReplaceVoyageLegs,
    voyageData,
    voyageLegs,
    vesselInformation,
    onSetEdititingVoyage,
    editingVoyage,
    clearVoyageLegs,
    voyageByMap,
  };
};

export default useCalculation;

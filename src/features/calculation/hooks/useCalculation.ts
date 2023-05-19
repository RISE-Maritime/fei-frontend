import { useCallback, useEffect, useState } from "react";
import {
  CalculationVessel,
  ReferenceValues,
  VoyageLeg,
} from "../types/calculationTypes";

const useCalculation = (
  defaultReferenceValues: ReferenceValues,
  referenceValuesLoading: boolean
) => {
  const [voyageLegs, setVoyageLegs] = useState<Array<Partial<VoyageLeg>>>([]);
  const [vesselInformation, setVesselInformation] = useState<
    Partial<CalculationVessel>
  >({
    number_of_propulsion_engines: 1,
  });
  const [editingVoyage, setEdititingVoyage] = useState(false);
  const [voyageByMap, setVoyageByMap] = useState(false);
  const [inputType, setInputType] = useState<"calculate" | "enter" | null>(
    null
  );
  const [referenceValues, setReferenceValues] = useState<ReferenceValues>();

  useEffect(() => {
    if (!referenceValuesLoading) {
      setReferenceValues(defaultReferenceValues);
    }
  }, [referenceValuesLoading, defaultReferenceValues]);

  const editAllVoyageLegs = (leg: Partial<VoyageLeg>) => {
    setVoyageLegs((prev) =>
      prev.map((oldLeg) => ({
        depth: leg.depth ?? oldLeg.depth,
        length: leg.length ?? oldLeg.length,
        speed: leg.speed ?? oldLeg.speed,
      }))
    );
  };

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

  const overrideVesselInformation = useCallback(
    (vesselInfo: Partial<CalculationVessel>) => {
      setVesselInformation(vesselInfo);
    },
    []
  );

  const overrideVoyageLegs = useCallback(
    (voyageLegs: Array<Partial<VoyageLeg>>) => {
      setVoyageLegs(voyageLegs);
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
    onReplaceVoyageLegs,
    voyageLegs,
    vesselInformation,
    onSetEdititingVoyage,
    editingVoyage,
    clearVoyageLegs,
    voyageByMap,
    editAllVoyageLegs,
    overrideVesselInformation,
    overrideVoyageLegs,
    inputType,
    setInputType,
    referenceValues,
  };
};

export default useCalculation;

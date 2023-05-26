import { useCallback, useEffect, useState, useMemo } from "react";
import {
  CalculationVessel,
  ReferenceValues,
  VoyageLeg,
} from "../types/calculationTypes";
import useActiveFunctions from "../../../components/Sidemenu/useActiveFunctions";

const useCalculation = (
  defaultReferenceValues: ReferenceValues,
  referenceValuesLoading: boolean
) => {
  const { isIndexActive, setIndexActive } = useActiveFunctions();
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
  const [changedReferenceValues, setReferenceValues] = useState<
    Partial<ReferenceValues>
  >({});

  useEffect(() => {
    if (inputType != null) setIndexActive(2);
    if (inputType == null) {
      setVesselInformation({ number_of_propulsion_engines: 1 });
      setVoyageLegs([]);
      setVoyageByMap(false);
      setEdititingVoyage(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inputType]);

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
      if (!isIndexActive(2)) {
        setIndexActive(2);
      }
    },
    [
      isIndexActive,
      setIndexActive,
      vesselInformation.design_draft,
      vesselInformation.design_speed,
    ]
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
        localRouteLegs[index] = {
          ...localRouteLegs[index],
          ...{
            depth: Number.isNaN(updated.depth) ? undefined : updated.depth,
            length: Number.isNaN(updated.length) ? undefined : updated.length,
            speed: Number.isNaN(updated.speed) ? undefined : updated.speed,
          },
        };
        return localRouteLegs;
      });
      if (!isIndexActive(2)) {
        setIndexActive(2);
      }
    },
    [isIndexActive, setIndexActive]
  );

  const onRemoveVoyageLeg = useCallback(
    (index: number) => {
      setVoyageLegs((prev) => {
        const localRouteLegs = [...prev];
        localRouteLegs.splice(index, 1);
        return localRouteLegs;
      });
      if (!isIndexActive(2)) {
        setIndexActive(2);
      }
    },
    [isIndexActive, setIndexActive]
  );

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
      if (!isIndexActive(2)) {
        setIndexActive(2);
      }
    },
    [isIndexActive, setIndexActive]
  );

  const onSetReferenceValue = useCallback(
    (key: keyof ReferenceValues, value: number) => {
      setReferenceValues((prev) => ({
        ...prev,
        [key]: Number.isNaN(value) ? undefined : value,
      }));
      if (!isIndexActive(2)) {
        setIndexActive(2);
      }
    },
    [isIndexActive, setIndexActive]
  );

  const onSetVesselInformation = useCallback(
    (key: keyof CalculationVessel, value: any, number?: boolean) => {
      if (number && Number.isNaN(value)) value = null;
      setVesselInformation((prev) => ({ ...prev, [key]: value }));
      if (!isIndexActive(2)) {
        setIndexActive(2);
      }
    },
    [isIndexActive, setIndexActive]
  );

  const overrideVesselInformation = useCallback(
    (vesselInfo: Partial<CalculationVessel>) => {
      setVesselInformation(vesselInfo);
      if (!isIndexActive(2)) {
        setIndexActive(2);
      }
    },
    [isIndexActive, setIndexActive]
  );

  const overrideVoyageLegs = useCallback(
    (voyageLegs: Array<Partial<VoyageLeg>>) => {
      setVoyageLegs(voyageLegs);
      if (!isIndexActive(2)) {
        setIndexActive(2);
      }
    },
    [isIndexActive, setIndexActive]
  );

  const onSetEdititingVoyage = useCallback(
    (editing: boolean) => {
      if (editing) setVoyageByMap(editing);
      setEdititingVoyage(editing);
      if (!isIndexActive(2)) {
        setIndexActive(2);
      }
    },
    [isIndexActive, setIndexActive]
  );

  const clearVoyageLegs = useCallback(() => {
    setEdititingVoyage(false);
    setVoyageLegs([]);
  }, []);

  const referenceValues: Partial<ReferenceValues> | undefined = useMemo(
    () => ({
      ...defaultReferenceValues,
      ...changedReferenceValues,
    }),
    [changedReferenceValues, defaultReferenceValues]
  );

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
    onSetReferenceValue,
  };
};

export default useCalculation;

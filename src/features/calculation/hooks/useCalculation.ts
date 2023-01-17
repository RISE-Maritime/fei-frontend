import { useCallback, useState } from "react";
import {
  CalculationVessel,
  VoyageData,
  VoyageLeg,
} from "../types/calculationTypes";

const useCalculation = () => {
  const [voyageData, setVoyageData] = useState<Partial<VoyageData>>({
    time_anchored: 0,
    time_at_berth: 0,
  });
  const [voyageLegs, setVoyageLegs] = useState<Array<Partial<VoyageLeg>>>([]);
  const [vesselInformation, setVesselInformation] = useState<
    Partial<CalculationVessel>
  >({
    propulsion_engine_type: "SSD",
    propulsion_engine_fuel_type: "HFO",
    propulsion_engine_age: "after_2000",
    type: "bulk_carrier",
    double_ended: false,
    number_of_propulsion_engines: 1,
  });
  const [enabled, setEnabled] = useState(true);
  const [editingVoyage, setEdititingVoyage] = useState(false);

  const onAddVoyageLeg = useCallback((length?: number) => {
    setVoyageLegs((prev) => [...prev, { length }]);
  }, []);

  const onSetVoyageInformation = useCallback(
    (index: number, updated: Partial<VoyageLeg>) => {
      // if (Object.values(updated).some(Number.isNaN)) return;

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
    (editing: boolean) => setEdititingVoyage(editing),
    [setEdititingVoyage]
  );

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
    enabled,
    setEnabled,
    onSetEdititingVoyage,
    editingVoyage,
  };
};

export default useCalculation;

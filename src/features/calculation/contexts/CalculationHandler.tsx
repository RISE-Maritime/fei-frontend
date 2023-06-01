import React from "react";
import useCalculation from "../hooks/useCalculation";
import useCetoWebsocket from "../hooks/useCetoWebsocket";
import { useQuery } from "@tanstack/react-query";
import { ReferenceValues } from "../types/calculationTypes";

export const CalculationContext = React.createContext<
  ReturnType<typeof useCalculation> & ReturnType<typeof useCetoWebsocket>
>({
  onAddVoyageLeg: () => {},
  onRemoveVoyageLeg: () => {},
  onSetVoyageInformation: () => {},
  onSetVesselInformation: () => {},
  voyageLegs: [],
  vesselInformation: {},
  lastMessage: null,
  onReplaceVoyageLegs: () => {},
  onSetEdititingVoyage: () => {},
  editingVoyage: false,
  clearVoyageLegs: () => {},
  voyageByMap: false,
  editAllVoyageLegs: () => {},
  overrideVesselInformation: () => {},
  overrideVoyageLegs: () => {},
  inputType: null,
  setInputType: () => {},
  validMessage: true,
  referenceValues: {},
  onSetReferenceValue: () => {},
});

interface Props {
  children?: React.ReactNode;
}

const CalculationHandler: React.FC<Props> = ({ children }) => {
  const { data: referenceValues } = useQuery(["default_reference_values"], () =>
    fetch("/api/referenceValues")
      .then((res) => res.json())
      .then((data: ReferenceValues) => {
        const newData: Partial<ReferenceValues> = {};
        Object.entries(data).forEach(([key, value]) => {
          newData[key as keyof ReferenceValues] = parseFloat(
            value.toFixed(1) ?? "0"
          );
        });
        return newData as ReferenceValues;
      })
  );

  const calc = useCalculation(referenceValues);
  const calcResult = useCetoWebsocket(
    calc.vesselInformation,
    calc.voyageLegs,
    calc.referenceValues,
    calc.inputType === "enter"
  );

  return (
    <CalculationContext.Provider value={{ ...calc, ...calcResult }}>
      {children}
    </CalculationContext.Provider>
  );
};

export default CalculationHandler;

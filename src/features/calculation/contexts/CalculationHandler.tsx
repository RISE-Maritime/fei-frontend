import React from "react";
import useCalculation from "../hooks/useCalculation";
import useCetoWebsocket from "../hooks/useCetoWebsocket";
import { useQuery } from "@tanstack/react-query";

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
  referenceValues: undefined,
  onSetReferenceValue: () => {},
});

interface Props {
  children?: React.ReactNode;
}

const CalculationHandler: React.FC<Props> = ({ children }) => {
  const { isLoading, data: referenceValues } = useQuery(
    ["default_reference_values"],
    () => fetch("/api/referenceValues").then((res) => res.json())
  );

  const calc = useCalculation(referenceValues, isLoading);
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

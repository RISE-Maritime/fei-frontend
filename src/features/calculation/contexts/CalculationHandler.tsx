import React from "react";
import useCalculation from "../hooks/useCalculation";
import useCetoWebsocket from "../hooks/useCetoWebsocket";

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
});

interface Props {
  children?: React.ReactNode;
}

const CalculationHandler: React.FC<Props> = ({ children }) => {
  const calc = useCalculation();
  const calcResult = useCetoWebsocket(calc.vesselInformation, calc.voyageLegs);

  return (
    <CalculationContext.Provider value={{ ...calc, ...calcResult }}>
      {children}
    </CalculationContext.Provider>
  );
};

export default CalculationHandler;

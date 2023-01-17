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
  voyageData: {},
  onSetVoyageData: () => {},
  enabled: false,
  setEnabled: () => {},
  onReplaceVoyageLegs: () => {},
  onSetEdititingVoyage: () => {},
  editingVoyage: false,
});

interface Props {
  children?: React.ReactNode;
}

const CalculationHandler: React.FC<Props> = ({ children }) => {
  const calc = useCalculation();
  const calcResult = useCetoWebsocket(
    calc.vesselInformation,
    calc.voyageLegs,
    calc.voyageData,
    calc.enabled
  );

  return (
    <CalculationContext.Provider value={{ ...calc, ...calcResult }}>
      {children}
    </CalculationContext.Provider>
  );
};

export default CalculationHandler;

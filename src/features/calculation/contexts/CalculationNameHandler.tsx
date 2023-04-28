import React from "react";
import useSavedNames from "../hooks/useSavedNames";

export const CalculationNameContext = React.createContext<
  ReturnType<typeof useSavedNames>
>({
  savedVesselName: "",
  savedVoyageName: "",
  setSavedVesselName: () => {},
  setSavedVoyageName: () => {},
});

const CalculationNameHandler: React.FC<{ children?: React.ReactNode }> = ({
  children,
}) => {
  const savedNames = useSavedNames();

  return (
    <CalculationNameContext.Provider value={{ ...savedNames }}>
      {children}
    </CalculationNameContext.Provider>
  );
};

export default CalculationNameHandler;

import { useState } from "react";

const useSavedNames = () => {
  const [savedVesselName, setSavedVesselName] = useState("");
  const [savedVoyageName, setSavedVoyageName] = useState("");

  return {
    savedVesselName,
    setSavedVesselName,
    savedVoyageName,
    setSavedVoyageName,
  };
};

export default useSavedNames;

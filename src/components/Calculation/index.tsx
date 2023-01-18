import React, { memo, useContext, useState } from "react";
import { styled, Tab, Tabs } from "@mui/material";
import Voyage from "./Voyage";
import Vessel from "./Vessel";
import { CalculationContext } from "../../features/calculation/contexts/CalculationHandler";

const TAB_VESSEL = 0;
const TAB_ROUTE = 1;

const Calculation = () => {
  const [tab, setTab] = useState(TAB_VESSEL);

  const showVessel = tab === TAB_VESSEL;
  const showRoute = tab === TAB_ROUTE;

  const {
    onAddVoyageLeg,
    onRemoveVoyageLeg,
    onSetVesselInformation,
    onSetVoyageInformation,
    vesselInformation,
    voyageLegs,
    voyageData,
    onSetVoyageData,
    enabled,
    setEnabled,
    editingVoyage,
    onSetEdititingVoyage,
  } = useContext(CalculationContext);

  return (
    <Container>
      <Tabs value={tab} onChange={(_, tab) => setTab(tab)}>
        <Tab label="Fartyg"></Tab>
        <Tab label="Rutt"></Tab>
      </Tabs>
      {showVessel && (
        <Vessel
          enabled={enabled}
          setEnabled={setEnabled}
          data={vesselInformation}
          updateData={onSetVesselInformation}
        />
      )}
      {showRoute && (
        <Voyage
          voyageLegs={voyageLegs}
          addVoyageLeg={onAddVoyageLeg}
          removeVoyageLeg={onRemoveVoyageLeg}
          setVoyageInformation={onSetVoyageInformation}
          setVoyageSummary={onSetVoyageData}
          voyageSummary={voyageData}
          editingVoyage={editingVoyage}
          setEditingVoyage={onSetEdititingVoyage}
        />
      )}
    </Container>
  );
};

const Container = styled("div")`
  height: calc(100vh - 32rem);
  overflow-y: auto;
  overflow-x: hidden;
`;

export default memo(Calculation);

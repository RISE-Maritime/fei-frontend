import React, { memo, useContext } from "react";
import Voyage from "./Voyage";
import Vessel from "./Vessel";
import { CalculationContext } from "../contexts/CalculationHandler";
import Tabs from "../../../common/components/Tabs";
import { useTranslation } from "react-i18next";
import styled from "styled-components/macro";
import useActiveFunctions from "../../../components/Sidemenu/useActiveFunctions";

const CalculationInput = () => {
  const { t } = useTranslation();
  const { isIndexActive } = useActiveFunctions();

  const {
    onAddVoyageLeg,
    onRemoveVoyageLeg,
    onSetVesselInformation,
    onSetVoyageInformation,
    vesselInformation,
    voyageLegs,
    voyageData,
    onSetVoyageData,
    editingVoyage,
    onSetEdititingVoyage,
    clearVoyageLegs,
    voyageByMap,
  } = useContext(CalculationContext);

  if (!isIndexActive(2)) return null;

  return (
    <Container>
      <Tabs
        initialTab={0}
        headers={[
          t("calculationInput.information"),
          t("calculationInput.route"),
        ]}
      >
        <Vessel
          enabled={isIndexActive(2)}
          data={vesselInformation}
          updateData={onSetVesselInformation}
        />
        <Voyage
          voyageLegs={voyageLegs}
          addVoyageLeg={onAddVoyageLeg}
          removeVoyageLeg={onRemoveVoyageLeg}
          setVoyageInformation={onSetVoyageInformation}
          setVoyageSummary={onSetVoyageData}
          voyageSummary={voyageData}
          editingVoyage={editingVoyage}
          setEditingVoyage={onSetEdititingVoyage}
          clearVoyageLegs={clearVoyageLegs}
          voyageByMap={voyageByMap}
        />
      </Tabs>
    </Container>
  );
};

const Container = styled.div`
  padding-top: ${({ theme }) => theme.spacing.sm};
`;

export default memo(CalculationInput);

import React, { memo, useContext, useState } from "react";
import Voyage from "./Voyage";
import SimpleVessel from "./SimpleVessel";
import { CalculationContext } from "../contexts/CalculationHandler";
import Tabs from "../../../common/components/Tabs";
import { useTranslation } from "react-i18next";
import styled from "styled-components/macro";
import useActiveFunctions from "../../../components/Sidemenu/useActiveFunctions";
import CalculationParameters from "./CalculationParameters";

const SimpleCalculationInput = () => {
  const { t } = useTranslation();
  const { isIndexActive } = useActiveFunctions();
  const [activeTab, setActiveTab] = useState(0);

  const {
    onAddVoyageLeg,
    onRemoveVoyageLeg,
    onSetVesselInformation,
    onSetVoyageInformation,
    vesselInformation,
    voyageLegs,
    editingVoyage,
    onSetEdititingVoyage,
    clearVoyageLegs,
    voyageByMap,
    editAllVoyageLegs,
    overrideVesselInformation,
    overrideVoyageLegs,
    setInputType,
  } = useContext(CalculationContext);

  return (
    <Container>
      <Tabs
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        headers={[
          t("calculationInput.information"),
          t("calculationInput.route"),
          t("calculationInput.newDriveTrain"),
        ]}
      >
        <SimpleVessel
          enabled={isIndexActive(2)}
          data={vesselInformation}
          updateData={onSetVesselInformation}
          overrideVesselInformation={overrideVesselInformation}
          setActiveTab={setActiveTab}
          onCancel={() => setInputType(null)}
        />
        <Voyage
          simple
          overrideVoyageLegs={overrideVoyageLegs}
          voyageLegs={voyageLegs}
          addVoyageLeg={onAddVoyageLeg}
          removeVoyageLeg={onRemoveVoyageLeg}
          setVoyageInformation={onSetVoyageInformation}
          editingVoyage={editingVoyage}
          setEditingVoyage={onSetEdititingVoyage}
          clearVoyageLegs={clearVoyageLegs}
          voyageByMap={voyageByMap}
          onEditAll={editAllVoyageLegs}
        />
        <CalculationParameters />
      </Tabs>
    </Container>
  );
};

const Container = styled.div`
  padding-top: ${({ theme }) => theme.spacing.default};
`;

export default memo(SimpleCalculationInput);

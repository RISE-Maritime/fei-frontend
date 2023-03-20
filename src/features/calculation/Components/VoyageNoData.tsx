import { faBars, faLocationDot } from "@fortawesome/free-solid-svg-icons";
import React, { useContext } from "react";
import { useTranslation } from "react-i18next";
import { IconButton } from "../../../common/buttons";
import { Flex } from "../../../common/containers";
import styled from "styled-components/macro";
import { CalculationContext } from "../contexts/CalculationHandler";

type Props = {
  onListClick: () => void;
  onMapClick: () => void;
};

const VoyageNoData: React.FC<Props> = ({ onListClick, onMapClick }) => {
  const { t } = useTranslation();
  const { editingVoyage } = useContext(CalculationContext);
  return (
    <>
      <Text>{t("calculationInput.noRoutes")}</Text>
      {!editingVoyage && (
        <StyledFlex align="center" gap="1rem" justify="space-between">
          <IconButton icon={faBars} variant="primary" onClick={onListClick}>
            {t("calculationInput.addInList")}
          </IconButton>
          <EditingVoyageText>{t("general.or")}</EditingVoyageText>
          <IconButton
            icon={faLocationDot}
            variant="primary"
            onClick={onMapClick}
          >
            {t("calculationInput.addOnMap")}
          </IconButton>
        </StyledFlex>
      )}
    </>
  );
};

const Text = styled.p`
  margin-top: ${({theme}) => theme.spacing.xs};
  margin-bottom: 0;
`

const EditingVoyageText = styled.p`
  margin-top: 0;
  margin-bottom: 0;
`

const StyledFlex = styled(Flex)`
  margin-top: ${({theme}) => theme.spacing.md};
`

export default VoyageNoData;

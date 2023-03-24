import { faBars, faLocationDot } from "@fortawesome/free-solid-svg-icons";
import React, { useContext } from "react";
import { useTranslation } from "react-i18next";
import { IconButton } from "../../../common/buttons";
import { Flex } from "../../../common/containers";
import styled from "styled-components/macro";
import { CalculationContext } from "../contexts/CalculationHandler";
import { Explanation } from "../../../common/text";

type Props = {
  onListClick: () => void;
  onMapClick: () => void;
};

const VoyageNoData: React.FC<Props> = ({ onListClick, onMapClick }) => {
  const { t } = useTranslation();
  const { editingVoyage } = useContext(CalculationContext);
  return (
    <>
      <ExplanationContainer column gap="xxs">
        <Explanation>{t("calculationInput.routeExplanation1")}</Explanation>
        <Explanation>{t("calculationInput.routeExplanation2")}</Explanation>
        <Explanation>{t("calculationInput.routeExplanation3")}</Explanation>
      </ExplanationContainer>
      {!editingVoyage && (
        <StyledFlex align="center" gap="default" justify="space-between">
          <IconButton icon={faBars} variant="primary" onClick={onListClick}>
            {t("calculationInput.addInList")}
          </IconButton>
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

const ExplanationContainer = styled(Flex)`
  padding-top: ${({ theme }) => theme.spacing.sm};
`;

const StyledFlex = styled(Flex)`
  margin-top: ${({ theme }) => theme.spacing.md};
`;

export default VoyageNoData;

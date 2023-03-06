import { faBars, faLocationDot } from "@fortawesome/free-solid-svg-icons";
import React from "react";
import { useTranslation } from "react-i18next";
import { IconButton } from "../../../common/buttons";
import { Flex } from "../../../common/containers";
import styled from "styled-components/macro";

type Props = {
  onListClick: () => void;
  onMapClick: () => void;
};

const VoyageNoData: React.FC<Props> = ({ onListClick, onMapClick }) => {
  const { t } = useTranslation();
  return (
    <>
      <FullWidth>{t("calculationInput.noRoutes")}</FullWidth>
      <FullWidth>
        <Flex align="center" gap="16px">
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
        </Flex>
      </FullWidth>
    </>
  );
};

const FullWidth = styled.div`
  grid-column-start: span 2;
`;

export default VoyageNoData;

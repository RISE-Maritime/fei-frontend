import React, { useContext } from "react";
import styled from "styled-components/macro";
import { faCheck, faClose } from "@fortawesome/free-solid-svg-icons";
import { useTranslation } from "react-i18next";
import { IconButton } from "../../../common/buttons";
import { Flex } from "../../../common/containers";
import { CalculationContext } from "../contexts/CalculationHandler";

type Props = {};

const VoyageMapEdit: React.FC<Props> = (props) => {
  const { t } = useTranslation();
  const { onSetEdititingVoyage, clearVoyageLegs } =
    useContext(CalculationContext);

  return (
    <Container>
      <Flex align="center" gap="default">
        <IconButton icon={faClose} variant="cancel" onClick={clearVoyageLegs}>
          {t("actions.clear")}
        </IconButton>
        <IconButton
          icon={faCheck}
          variant="primary"
          onClick={() => onSetEdititingVoyage(false)}
        >
          {t("actions.done")}
        </IconButton>
      </Flex>
    </Container>
  );
};

const Container = styled.div`
  background-color: transparent;
  position: absolute;
  bottom: 20px;
  right: 50%;
  left: 50%;
`;

export default VoyageMapEdit;

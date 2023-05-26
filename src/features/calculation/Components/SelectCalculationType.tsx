import React, { memo, useContext, useState } from "react";
import { useTranslation } from "react-i18next";
import styled from "styled-components/macro";
import Button from "../../../common/buttons/Button";
import { Explanation } from "../../../common/text";
import Header from "../../../common/text/Header";
import CalculationInput from "./CalculationInput";
import SimpleCalculationInput from "./SimpleCalculationInput";
import { CalculationContext } from "../contexts/CalculationHandler";

const SelectCalculationType = () => {
  const { t } = useTranslation();

  const { inputType, setInputType } = useContext(CalculationContext);

  if (inputType === "calculate") {
    return <CalculationInput />;
  }

  if (inputType === "enter") {
    return <SimpleCalculationInput />;
  }

  return (
    <Container>
      <Row>
        <Header type="h3">
          {t("selectCalculationType.calculationInputHeading")}
        </Header>
        <div>
          <Explanation>
            {t("selectCalculationType.calculationInputExplanation")}
          </Explanation>
        </div>
        <Button variant="primary" onClick={() => setInputType("calculate")}>
          {t("selectCalculationType.calculationInputButtonText")}
        </Button>
      </Row>
      <Row>
        <Header type="h3">
          {t("selectCalculationType.simpleCalculationInputHeading")}
        </Header>
        <div>
          <Explanation>
            {t("selectCalculationType.simpleCalculationInputExplanation")}
          </Explanation>
        </div>
        <Button variant="primary" onClick={() => setInputType("enter")}>
          {t("selectCalculationType.simpleCalculationInputButtonText")}
        </Button>
      </Row>
    </Container>
  );
};

const Container = styled.div`
  padding-top: ${({ theme }) => theme.spacing.default};
`;

const Row = styled.div`
  &:not(:first-child) {
    margin-top: ${({ theme }) => theme.spacing.md};
  }

  > ${Button} {
    margin-top: ${({ theme }) => theme.spacing.default};
  }
`;

export default memo(SelectCalculationType);

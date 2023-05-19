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
        <Header type="h3">Beräkna/Calculate energianvändning</Header>
        <div>
          <Explanation>
            Använd för att räkna ut din energianvändning...
          </Explanation>
        </div>
        <Button variant="primary" onClick={() => setInputType("calculate")}>
          Beräkna
        </Button>
      </Row>
      <Row>
        <Header type="h3">Ange/Enter energianvändning</Header>
        <div>
          <Explanation>
            Använd för att ange din befintliga energianvändning...
          </Explanation>
        </div>
        <Button variant="primary" onClick={() => setInputType("enter")}>
          Ange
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

import React, { useContext } from "react";
import { Card, Paper, Stack, Typography } from "@mui/material";
import styled from "styled-components/macro";
import { CalculationContext } from "../contexts/CalculationHandler";
import {
  getBatteryResult,
  getGasHydrogenResult,
} from "../utils/getCalculationResultData";
import useActiveFunctions from "../../../components/Sidemenu/useActiveFunctions";
import Tabs from "../../../common/components/Tabs";
import { Header } from "../../../common/text";
import { useTranslation } from "react-i18next";
import { Flex } from "../../../common/containers";

interface Props {}

const CalculationResult: React.FC<Props> = () => {
  const { lastMessage } = useContext(CalculationContext);
  const { isIndexActive } = useActiveFunctions();
  const { t } = useTranslation();

  if (lastMessage != null && lastMessage.errors != null) {
    return (
      <div>
        {lastMessage.errors.map((error: string, i: number) => (
          <Typography key={i} sx={{ textAlign: "center" }}>
            {error}
          </Typography>
        ))}
      </div>
    );
  }

  if (!lastMessage || !lastMessage[0] || !lastMessage[1] || !isIndexActive(2))
    return null;

  const outputGasHydrogen = getGasHydrogenResult(lastMessage, t);
  const outputBattery = getBatteryResult(lastMessage, t);

  return (
    <div>
      <Header type="h2">{t("sidemenu.calculation")}</Header>
      <Tabs initialTab={0} headers={["Hydrogen", "Electricity"]}>
        <Flex column>
          {outputGasHydrogen.map((output) => (
            <Flex column gap="8px">
              <Header type="h3">{output.header}</Header>
              {output.values.map(({ label, value, decimals, unit }) => (
                <InfoDisplay
                  label={label}
                  value={value}
                  decimals={decimals}
                  unit={unit}
                />
              ))}
            </Flex>
          ))}
        </Flex>
        <Flex column>
          {outputBattery.map((output) => (
            <Flex column gap="8px">
              <Header type="h3">{output.header}</Header>
              {output.values.map(({ label, value, decimals, unit }) => (
                <InfoDisplay
                  label={label}
                  value={value}
                  decimals={decimals}
                  unit={unit}
                />
              ))}
            </Flex>
          ))}
        </Flex>
      </Tabs>
    </div>
  );
};

const InfoLabel = styled.span`
  font-family: ${({ theme }) => theme.text.input.fontFamily};
  font-size: ${({ theme }) => theme.text.input.fontSize};
  background-color: ${({ theme }) => theme.text.input.backgroundColor};
  letter-spacing: ${({ theme }) => theme.text.input.letterSpacing};
  line-height: ${({ theme }) => theme.text.input.lineHeight};
  padding: ${({ theme }) => theme.spacing.xs};
  color: ${({ theme }) => theme.text.input.color};
`;

const InfoValue = styled.span``;

const InfoContainer = styled(Flex)`
  border-bottom: 1px solid ${({ theme }) => theme.colors.borderGrey};
`;

const InfoDisplay: React.FC<{
  label: string;
  value: number;
  unit?: string;
  decimals?: number;
  color?: "success" | "warning";
}> = ({ label, value, unit, decimals = 3 }) => {
  return (
    <InfoContainer align="center" justify="space-between">
      <InfoLabel>{label}</InfoLabel>
      <InfoValue>
        {value?.toFixed(decimals)} {unit}
      </InfoValue>
    </InfoContainer>
  );
};

export default CalculationResult;

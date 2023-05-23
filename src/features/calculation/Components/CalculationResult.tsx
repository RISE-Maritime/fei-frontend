import React, { useContext } from "react";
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
import { Icon, Tooltip } from "../../../common/components";
import { faQuestionCircle } from "@fortawesome/free-regular-svg-icons";

interface Props {}

const CalculationResult: React.FC<Props> = () => {
  const { lastMessage, validMessage } = useContext(CalculationContext);
  const { isIndexActive } = useActiveFunctions();
  const { t } = useTranslation();

  if (!validMessage) return null;

  if (lastMessage != null && lastMessage.errors != null) {
    return (
      <ResultContainer>
        <div>
          {lastMessage.errors.map((error: string, i: number) => (
            <span key={i}>{error}</span>
          ))}
        </div>
      </ResultContainer>
    );
  }

  if (!lastMessage || !lastMessage[0] || !lastMessage[1] || !isIndexActive(2))
    return null;

  const outputGasHydrogen = getGasHydrogenResult(lastMessage, t);
  const outputBattery = getBatteryResult(lastMessage, t);

  return (
    <ResultContainer>
      <CalculationContainer column>
        <StyledHeader type="h2">{t("sidemenu.calculation")}</StyledHeader>
        <Tabs
          initialTab={0}
          headers={[
            t("calculationResult.hydrogen"),
            t("calculationResult.electricity"),
          ]}
        >
          <Flex column>
            {outputGasHydrogen.map((output, i) => (
              <SectionContainer key={`${output.header}-${i}`} column>
                <Header type="h3">{output.header}</Header>
                {output.values.map(
                  ({ label, value, decimals, unit, tooltip }) => (
                    <InfoDisplay
                      key={label + value + unit}
                      label={label}
                      value={value}
                      decimals={decimals}
                      unit={unit}
                      tooltip={tooltip}
                    />
                  )
                )}
              </SectionContainer>
            ))}
          </Flex>
          <Flex column>
            {outputBattery.map((output, i) => (
              <SectionContainer key={`${output.header}-${i}`} column>
                <Header type="h3">{output.header}</Header>
                {output.values.map(
                  ({ label, value, decimals, unit, tooltip }) => (
                    <InfoDisplay
                      key={label + value + unit}
                      label={label}
                      value={value}
                      decimals={decimals}
                      unit={unit}
                      tooltip={tooltip}
                    />
                  )
                )}
              </SectionContainer>
            ))}
          </Flex>
        </Tabs>
      </CalculationContainer>
    </ResultContainer>
  );
};

const ResultContainer = styled.div`
  position: absolute;
  top: 10px;
  left: 420px;
  width: 320px;
  background-color: ${({ theme }) => theme.colors.white};
  padding: ${({ theme }) => theme.spacing.sm};
  margin-left: ${({ theme }) => theme.spacing.sm};
`;

const CalculationContainer = styled(Flex)`
  padding: ${({ theme }) => theme.spacing.sm};
  max-height: 90vh;
  overflow-y: auto;
`;

const SectionContainer = styled(Flex)`
  padding-bottom: ${({ theme }) => theme.spacing.sm};
`;

const StyledHeader = styled(Header)`
  margin-bottom: ${({ theme }) => "-" + theme.spacing.sm};
`;

const InfoContainer = styled(Flex)`
  position: relative;
  padding-top: ${({ theme }) => theme.spacing.xs};
  padding-bottom: ${({ theme }) => theme.spacing.xs};
  border-bottom: 1px solid ${({ theme }) => theme.colors.borderGrey};
`;

const InfoLabel = styled.span`
  font-family: ${({ theme }) => theme.text.input.fontFamily};
  font-size: ${({ theme }) => theme.text.input.fontSize};
  background-color: ${({ theme }) => theme.text.input.backgroundColor};
  line-height: ${({ theme }) => theme.text.input.lineHeight};
  color: ${({ theme }) => theme.colors.greyDark};
  position: relative;
`;

const InfoValue = styled.span``;

const InfoDisplay: React.FC<{
  label: string;
  value: number;
  unit?: string;
  decimals?: number;
  tooltip?: string;
  color?: "success" | "warning";
}> = ({ label, value, unit, decimals = 3, tooltip }) => {
  var fValue;
  var small;
  if (value !== 0.0 && value < 0.1) {
    fValue = 0.01;
    small = true;
  } else {
    fValue = value?.toFixed(decimals);
    small = false;
  }
  return (
    <InfoContainer align="center" justify="space-between">
      <InfoLabel>
        {label}
        {tooltip && (
          <TooltipWrapper>
            <Tooltip tooltip={tooltip}>
              <StyledIcon icon={faQuestionCircle} size="xs" />
            </Tooltip>
          </TooltipWrapper>
        )}
      </InfoLabel>

      <InfoValue>
        {small && ">"} {value && fValue} {unit}
      </InfoValue>
    </InfoContainer>
  );
};

const TooltipWrapper = styled.span`
  position: absolute;
  top: ${({ theme }) => "-" + theme.spacing.xxs};
  right: ${({ theme }) => "-" + theme.spacing.default};
`;

const StyledIcon = styled(Icon)`
  color: ${({ theme }) => theme.colors.greyDark};
`;

export default CalculationResult;

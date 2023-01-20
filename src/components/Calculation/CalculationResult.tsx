import React, { useContext } from "react";
import { Card, Paper, Stack, styled, Typography } from "@mui/material";
import { CalculationContext } from "../../features/calculation/contexts/CalculationHandler";
import {
  getBatteryResult,
  getGasHydrogenResult,
} from "../../features/calculation/utils/getCalculationResultData";

interface Props {}

const CalculationResult: React.FC<Props> = () => {
  const { lastMessage, enabled } = useContext(CalculationContext);

  if (lastMessage != null && lastMessage.errors != null) {
    return (
      <Container>
        {lastMessage.errors.map((error: string, i: number) => (
          <Typography key={i} sx={{ textAlign: "center" }}>
            {error}
          </Typography>
        ))}
      </Container>
    );
  }

  if (!lastMessage || !lastMessage[0] || !lastMessage[1] || !enabled)
    return null;

  const outputGasHydrogen = getGasHydrogenResult(lastMessage);
  const outputBattery = getBatteryResult(lastMessage);

  return (
    <Container>
      <Stack>
        <CalculationCard>
          <CardHeader variant="h5">Gas/Vätgas-system</CardHeader>
          {outputGasHydrogen.map((o) => (
            <React.Fragment key={o.header}>
              <CalculationSectionCard>
                {o.header && <InfoHeader>{o.header}</InfoHeader>}
                <InfoContainer>
                  {o.values.map((value) => (
                    <InfoDisplay
                      key={value.label}
                      label={value.label}
                      value={value.value}
                      unit={value.unit}
                      decimals={value.decimals}
                    />
                  ))}
                </InfoContainer>
              </CalculationSectionCard>
            </React.Fragment>
          ))}
        </CalculationCard>
        <CalculationCard>
          <CardHeader variant="h5">Batterisystem</CardHeader>
          {outputBattery.map((o) => (
            <React.Fragment key={o.header}>
              <CalculationSectionCard>
                {o.header && <InfoHeader>{o.header}</InfoHeader>}
                <InfoContainer>
                  {o.values.map((value) => (
                    <InfoDisplay
                      key={value.label}
                      label={value.label}
                      value={value.value}
                      unit={value.unit}
                      decimals={value.decimals}
                    />
                  ))}
                </InfoContainer>
              </CalculationSectionCard>
            </React.Fragment>
          ))}
        </CalculationCard>
      </Stack>
    </Container>
  );
};

const InfoDisplay: React.FC<{
  label: string;
  value: number;
  unit?: string;
  decimals?: number;
  color?: "success" | "warning";
}> = ({ label, value, unit, decimals = 3 }) => {
  return (
    <div>
      <Typography sx={{ fontWeight: 600 }} variant="caption">
        {label}
      </Typography>
      <Typography sx={{ fontSize: "14px" }}>
        {value?.toFixed(decimals)} {unit}
      </Typography>
    </div>
  );
};

const Container = styled(Paper)`
  position: relative;
  padding: 20px;
  max-height: calc(100vh - 65px);
`;

const CalculationSectionCard = styled("div")`
  margin: 5px 0px;
  padding: 5px;
`;

const InfoHeader = styled("h6")`
  font-weight: 400;
  font-size: 16px;
  margin: 0 0;
  margin-bottom: 4px;
`;

const InfoContainer = styled("div")`
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  align-items: center;
  column-gap: 60px;
  row-gap: 5px;
`;

const CalculationCard = styled(Card)`
  margin: 10px 0px;
  padding: 5px 10px;
`;

const CardHeader = styled(Typography)`
  padding: 4px 5px;
`;

export default CalculationResult;

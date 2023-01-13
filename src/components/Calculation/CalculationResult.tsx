import React, { useContext } from "react";
import { Card, Paper, Stack, styled, Typography } from "@mui/material";
import { CalculationContext } from "../../features/calculation/contexts/CalculationHandler";

interface Props {}

type Output = Array<{
  header: string | null;
  values: Array<{
    label: string;
    value: number;
    unit?: string;
    decimals?: number;
  }>;
}>;

const CalculationResult: React.FC<Props> = () => {
  const { lastMessage, enabled } = useContext(CalculationContext);

  if (
    !lastMessage ||
    lastMessage.errors != null ||
    !lastMessage[0] ||
    !lastMessage[1] ||
    !enabled
  )
    return null;

  const outputGasHydrogen: Output = [
    {
      header: "Summering",
      values: [
        {
          label: "Total vikt",
          value: lastMessage[0].total_weight_kg,
          unit: "kg",
        },
        {
          label: "Total volym",
          value: lastMessage[0].total_volume_m3,
          unit: "m³",
        },
        {
          label: "Ändring, djupgående",
          value: lastMessage[0].change_in_draft_m,
          decimals: 3,
          unit: "m",
        },
      ],
    },
    {
      header: "Elektriska motorer",
      values: [
        {
          label: "Antal motorer",
          value: lastMessage[0].details?.electrical_engines?.number_of_engines,
          unit: "",
          decimals: 0,
        },
        {
          label: "Kraft per motor",
          value:
            lastMessage[0].details?.electrical_engines?.power_per_engine_kW,
          unit: "kW",
        },
        {
          label: "Volym per motor",
          value:
            lastMessage[0].details?.electrical_engines?.volume_per_engine_m3,
          unit: "m³",
        },
        {
          label: "Vikt per motor",
          value:
            lastMessage[0].details?.electrical_engines?.weight_per_engine_kg,
          unit: "kg",
        },
      ],
    },
    {
      header: "Bränslecell system",
      values: [
        {
          label: "Kraft",
          value: lastMessage[0].details?.fuel_cell_system?.power_kW,
          unit: "kW",
          decimals: 0,
        },
        {
          label: "Volym",
          value: lastMessage[0].details?.fuel_cell_system?.volume_m3,
          unit: "m³",
        },
        {
          label: "Vikt",
          value: lastMessage[0].details?.fuel_cell_system?.weight_kg,
          unit: "kg",
          decimals: 0,
        },
      ],
    },
    {
      header: "Gastankar",
      values: [
        {
          label: "Kapacitet",
          value: lastMessage[0].details?.gas_tanks?.capacity_kg,
          unit: "kg",
        },
        {
          label: "Volym",
          value: lastMessage[0].details?.gas_tanks?.volume_m3,
          unit: "m³",
        },
        {
          label: "Vikt",
          value: lastMessage[0].details?.gas_tanks?.weight_kg,
          unit: "kg",
        },
      ],
    },
    {
      header: "Vätgas",
      values: [
        {
          label: "Vikt",
          value: lastMessage[0].details?.hydrogen?.weight_kg,
          unit: "kg",
        },
      ],
    },
  ];

  const outputBattery: Output = [
    {
      header: "Summering",
      values: [
        {
          label: "Total vikt",
          value: lastMessage[1].total_weight_kg,
          decimals: 3,
          unit: "kg",
        },
        {
          label: "Total volym",
          value: lastMessage[1].total_volume_m3,
          decimals: 3,
          unit: "m³",
        },
        {
          label: "Ändring, djupgående",
          value: lastMessage[1].change_in_draft_m,
          decimals: 3,
          unit: "m",
        },
      ],
    },
    {
      header: "Batterisystem",
      values: [
        {
          label: "Vikt",
          value: lastMessage[1].details?.battery_system?.weight_kg,
          decimals: 3,
          unit: "kg",
        },
        {
          label: "Volym",
          value: lastMessage[1].details?.battery_system?.volume_m3,
          decimals: 3,
          unit: "m³",
        },
        {
          label: "Kapacitet",
          value: lastMessage[1].details?.battery_system?.capacity_kWh,
          decimals: 3,
          unit: "kWh",
        },
      ],
    },
    {
      header: "Elektriska system",
      values: [
        {
          label: "Antal motorer",
          value: lastMessage[1].details?.electrical_engines?.number_of_engines,
          decimals: 0,
          unit: "st",
        },
        {
          label: "Vikt per motor",
          value:
            lastMessage[1].details?.electrical_engines?.weight_per_engine_kg,
          decimals: 3,
          unit: "kg",
        },
        {
          label: "Volym per motor",
          value:
            lastMessage[1].details?.electrical_engines?.volume_per_engine_m3,
          decimals: 3,
          unit: "m³",
        },
        {
          label: "Kraft per motor",
          value:
            lastMessage[1].details?.electrical_engines?.power_per_engine_kW,
          decimals: 3,
          unit: "kW",
        },
      ],
    },
  ];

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

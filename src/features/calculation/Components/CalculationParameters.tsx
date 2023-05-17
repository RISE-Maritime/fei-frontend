import React from "react";
import { Flex, Grid } from "../../../common/containers";
import Label from "../../../common/input/Label";
import { useTranslation } from "react-i18next";
import { Input } from "../../../common/input";
import styled from "styled-components/macro";
import { Explanation, Header } from "../../../common/text";
import { Icon } from "../../../common/components";

interface Props {}

const CaclculationParameters: React.FC<Props> = ({}) => {
  const { t } = useTranslation();

  return (
    <div>
      <div>
        <Header type="h2">Alternativ drivlina</Header>
        <Explanation>Ändra beräkningsparameterar lorem ipsum</Explanation>
      </div>

      <div>
        <Header type="h3">Batteri</Header>
        <StyledGrid columnsTemplate="50% 1fr" gap="default">
          <Label
            label={t("calculationInput.vessel.size")}
            tooltip={t("calculationInput.vessel.sizeTooltip")}
          >
            <Input
              unit="missing"
              //type="number"
              //value={data.size ?? ""}
              //onChange={(e) => updateData("size", parseFloat(e.target.value))}
            />
          </Label>
        </StyledGrid>
      </div>

      <div>
        <Header type="h3">Bränsleceller</Header>
        <StyledGrid columnsTemplate="50% 1fr" gap="default">
          <Label
            label={t("calculationInput.vessel.size")}
            tooltip={t("calculationInput.vessel.sizeTooltip")}
          >
            <Input
              unit="missing"
              //type="number"
              //value={data.size ?? ""}
              //onChange={(e) => updateData("size", parseFloat(e.target.value))}
            />
          </Label>
        </StyledGrid>
      </div>
    </div>
  );
};

const FullWidth = styled.div`
  grid-column-start: span 2;
`;

const StyledGrid = styled(Grid)`
  margin-top: ${({ theme }) => theme.spacing.default};

  &:not(:last-child) {
    margin-bottom: ${({ theme }) => theme.spacing.md};
  }
`;

const WarningIcon = styled(Icon)`
  color: ${({ theme }) => theme.colors.warning};
`;

export default CaclculationParameters;

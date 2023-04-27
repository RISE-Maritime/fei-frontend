import { useTranslation } from "react-i18next";
import styled from "styled-components/macro";
import { Grid } from "../../common/containers";
import { Input, RadioGroup } from "../../common/input";
import Label from "../../common/input/Label";
import { InfrastructureSubmission } from "./SubmissionForm";

type Props = {
  operational?: InfrastructureSubmission["operational"];
  operationalFromYear?: number;
  onInputChanged: (operationalFromYear?: number) => void;
  onOperationalSelected: (
    type: InfrastructureSubmission["operational"]
  ) => void;
};

const OperationalInput = (props: Props) => {
  const { t } = useTranslation();

  const labelForInput =
    props.operational === "planned"
      ? t("infrastructure.plannedOperationalFromYear")
      : t("infrastructure.operationalFromYear");

  return (
    <div>
      <RadioGroup
        items={[
          {
            key: "operational",
            label: t("infrastructure.operationalInstallation"),
          },
          { key: "planned", label: t("infrastructure.plannedInstallation") },
        ]}
        onValueChange={(value) =>
          props.onOperationalSelected(
            value as InfrastructureSubmission["operational"]
          )
        }
        value={props.operational}
      />
      <StyledGrid gap="lg" columnsTemplate="1fr 1fr">
        <Label label={labelForInput}>
          <Input
            type="number"
            value={props.operationalFromYear ?? ""}
            onChange={(event) =>
              props.onInputChanged(parseInt(event.target.value) || undefined)
            }
          />
        </Label>
      </StyledGrid>
    </div>
  );
};

const StyledGrid = styled(Grid)`
  margin-top: ${({ theme }) => theme.spacing.md};
`;

export default OperationalInput;

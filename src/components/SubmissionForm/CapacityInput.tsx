import { useTranslation } from "react-i18next";
import { Button } from "../../common/buttons";
import { Grid } from "../../common/containers";
import { Input, RadioGroup } from "../../common/input";
import Label from "../../common/input/Label";
import { InfrastructureSubmission } from "./SubmissionForm";

type Props = {
  capacity?: number;
  type?: InfrastructureSubmission["type"];
  subtype?: InfrastructureSubmission["subtype"];
  onCapacityChanged: (capacity?: number) => void;
};

const CapacityInput = (props: Props) => {
  const { t } = useTranslation();

  const labelForType = {
    electricity: props.subtype === "vessel" ? "MWh" : "MW",
    hydrogen:
      props.subtype === "vessel"
        ? "kgH2"
        : t("infrastructure.hydrogenCapacityPerDay"),
  };

  const tooltipForType = {
    electricity:
      props.subtype === "vessel"
        ? t("infrastructure.capacityTooltipElectricityVessel")
        : t("infrastructure.capacityTooltipElectricity"),
    hydrogen:
      props.subtype === "vessel"
        ? t("infrastructure.capacityTooltipHydrogenVessel")
        : t("infrastructure.capacityTooltipHydrogen"),
  };

  return (
    <Grid gap="lg" columnsTemplate="1fr 1fr">
      <Label
        label={t("infrastructure.capacity")}
        tooltip={props.type && tooltipForType[props.type]}
      >
        <Input
          unit={props.type && labelForType[props.type]}
          type="number"
          value={props.capacity ?? ""}
          onChange={(event) =>
            props.onCapacityChanged(parseFloat(event.target.value) || undefined)
          }
        />
      </Label>
    </Grid>
  );
};

export default CapacityInput;

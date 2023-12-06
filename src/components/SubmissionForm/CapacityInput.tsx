import { useTranslation } from "react-i18next";
import { Grid } from "../../common/containers";
import { Input } from "../../common/input";
import Label from "../../common/input/Label";
import { InfrastructureSubmission } from "./SubmissionForm";
import { unitForInstallationType } from "../../util/unitForInstallationType";

type Props = {
  capacity?: number;
  type?: InfrastructureSubmission["type"];
  subtype?: InfrastructureSubmission["subtype"];
  onCapacityChanged: (capacity?: number) => void;
};

const CapacityInput = (props: Props) => {
  const { t } = useTranslation();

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
          unit={
            props.type && unitForInstallationType(props.type, props.subtype, t)
          }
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

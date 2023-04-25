import { useTranslation } from "react-i18next";
import { Button } from "../../common/buttons";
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
    hydrogen: props.subtype === "vessel" ? "kgH2" : "kgH2/dygn TRANSLATERA",
  };

  return (
    <div>
      <Label label={t("infrastructure.capacity")}>
        <Input
          unit={props.type && labelForType[props.type]}
          type="number"
          value={props.capacity ?? ""}
          onChange={(event) =>
            props.onCapacityChanged(parseFloat(event.target.value) || undefined)
          }
        />
      </Label>
    </div>
  );
};

export default CapacityInput;

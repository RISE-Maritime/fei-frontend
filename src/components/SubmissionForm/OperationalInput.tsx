import { useTranslation } from "react-i18next";
import { Button } from "../../common/buttons";
import { Checkbox, Input, RadioGroup } from "../../common/input";
import Label from "../../common/input/Label";

type Props = {
  operational?: boolean;
  operationalFromYear?: number;
  onInputChanged: (operationalFromYear?: number, operational?: boolean) => void;
};

const OperationalInput = (props: Props) => {
  const { t } = useTranslation();

  return (
    <div>
      <div>
        <Checkbox
          id="operational-checkbox"
          label={t("infrastructure.operational")}
          onCheckedChange={(checked) =>
            props.onInputChanged(props.operationalFromYear, !!checked)
          }
          checked={props.operational}
        />
      </div>
      <div>
        <Label label={t("infrastructure.operationalFromYear")}>
          <Input
            type="number"
            value={props.operationalFromYear ?? ""}
            onChange={(event) =>
              props.onInputChanged(
                parseInt(event.target.value) || undefined,
                props.operational
              )
            }
          />
        </Label>
      </div>
    </div>
  );
};

export default OperationalInput;

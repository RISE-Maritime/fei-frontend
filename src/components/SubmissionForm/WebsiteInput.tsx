import { useTranslation } from "react-i18next";
import { Button } from "../../common/buttons";
import { Checkbox, Input, RadioGroup } from "../../common/input";
import Label from "../../common/input/Label";

type Props = {
  website?: string;
  onWebsiteChanged: (website?: string) => void;
};

const OperationalInput = (props: Props) => {
  const { t } = useTranslation();

  return (
    <div>
      <Label label={t("infrastructure.website")}>
        <Input
          type="text"
          value={props.website ?? ""}
          onChange={(event) => props.onWebsiteChanged(event.target.value)}
        />
      </Label>
    </div>
  );
};

export default OperationalInput;

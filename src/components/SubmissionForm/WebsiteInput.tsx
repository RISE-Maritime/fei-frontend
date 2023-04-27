import { useTranslation } from "react-i18next";
import { Button } from "../../common/buttons";
import { Grid } from "../../common/containers";
import { Checkbox, Input, RadioGroup } from "../../common/input";
import Label from "../../common/input/Label";

type Props = {
  website?: string;
  onWebsiteChanged: (website?: string) => void;
};

const OperationalInput = (props: Props) => {
  const { t } = useTranslation();

  return (
    <Grid gap="lg" columnsTemplate="1fr 1fr">
      <Label label={t("infrastructure.website")}>
        <Input
          type="url"
          value={props.website ?? ""}
          onChange={(event) => props.onWebsiteChanged(event.target.value)}
        />
      </Label>
    </Grid>
  );
};

export default OperationalInput;

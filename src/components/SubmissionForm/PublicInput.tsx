import { useTranslation } from "react-i18next";
import { Checkbox, RadioGroup } from "../../common/input";
import { InfrastructureSubmission } from "./SubmissionForm";

type Props = {
  public?: boolean;
  onPublicChanged: (isPublic: boolean) => void;
};

const PublicInput = (props: Props) => {
  const { t } = useTranslation();

  return (
    <Checkbox
      id="public-checkbox"
      label={t("infrastructure.publicLabel")}
      onCheckedChange={(checked) => props.onPublicChanged(!!checked)}
      checked={props.public}
    />
  );
};

export default PublicInput;

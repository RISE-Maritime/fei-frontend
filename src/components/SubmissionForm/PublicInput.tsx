import { useTranslation } from "react-i18next";
import { Checkbox, RadioGroup } from "../../common/input";
import { InfrastructureSubmission } from "./SubmissionForm";

type Props = {
  public?: InfrastructureSubmission["public"];
  onPublicSelected: (subtype: InfrastructureSubmission["public"]) => void;
};

const PublicInput = (props: Props) => {
  const { t } = useTranslation();

  return (
    <RadioGroup
      items={[
        { key: "yes", label: t("infrastructure.isPublicLabel") },
        { key: "no", label: t("infrastructure.isNotPublicLabel") },
      ]}
      onValueChange={(value) =>
        props.onPublicSelected(value as InfrastructureSubmission["public"])
      }
      value={props.public}
    />
  );
};

export default PublicInput;

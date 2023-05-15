import { useTranslation } from "react-i18next";
import { RadioGroup } from "../../common/input";
import { InfrastructureSubmission } from "./SubmissionForm";

type Props = {
  type?: InfrastructureSubmission["type"];
  subtype?: InfrastructureSubmission["subtype"];
  onSubtypeSelected: (subtype: InfrastructureSubmission["subtype"]) => void;
};

const SubtypeInput = (props: Props) => {
  const { t } = useTranslation();

  const typeItems = {
    electricity: [
      { key: "vessel", label: t("typesubtype.vessel") },
      { key: "land current", label: t("typesubtype.landcurrentelectricity") },
      { key: "charging", label: t("typesubtype.chargingelectricity") },
    ],
    hydrogen: [
      { key: "vessel", label: t("typesubtype.vessel") },
      { key: "liquid", label: t("typesubtype.liquidhydrogen") },
      { key: "compressed", label: t("typesubtype.compressedhydrogen") },
    ],
  };

  if (!props.type) {
    return <p>{t("infrastructure.subtypeHelpDescription")}</p>;
  }

  return (
    <RadioGroup
      disabled={!props.type}
      items={typeItems[props.type!]}
      onValueChange={(value) =>
        props.onSubtypeSelected(value as InfrastructureSubmission["subtype"])
      }
      value={props.subtype}
    />
  );
};

export default SubtypeInput;

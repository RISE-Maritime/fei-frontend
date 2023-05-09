import { useTranslation } from "react-i18next";
import styled from "styled-components/macro";
import { RadioGroup } from "../../common/input";
import { InfrastructureSubmission } from "./SubmissionForm";

type Props = {
  type?: InfrastructureSubmission["type"];
  onTypeSelected: (type: InfrastructureSubmission["type"]) => void;
};

const TypeInput = (props: Props) => {
  const { t } = useTranslation();

  return (
    <RadioGroup
      items={[
        { key: "electricity", label: t("typesubtype.electricity") },
        { key: "hydrogen", label: t("typesubtype.hydrogen") },
      ]}
      onValueChange={(value) =>
        props.onTypeSelected(value as InfrastructureSubmission["type"])
      }
      value={props.type}
    />
  );
};

export default TypeInput;

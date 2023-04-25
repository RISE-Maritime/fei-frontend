import { faPlus } from "@fortawesome/free-solid-svg-icons";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { ActionButton } from "../../common/buttons";
import { Dialog, Icon } from "../../common/components";
import LocationInput from "./LocationInput";
import SubtypeInput from "./SubtypeInput";
import TypeInput from "./TypeInput";

export type InfrastructureSubmission = {
  name: string;
  capacity: number;
  latitude: number;
  longitude: number;
  operationalFromYear: number;
  website: string;
  operational: boolean;
  public: boolean;
  type: "hydrogen" | "electricity";
  subtype: "compressed" | "liquid" | "land_current" | "charging" | "vessel";
};

const SubmissionForm = () => {
  const { t } = useTranslation();
  const [data, setData] = useState<Partial<InfrastructureSubmission>>({});

  // FOR DEBUGGING, REMOVE ME
  useEffect(() => {
    console.log(data);
  }, [data]);

  return (
    <Dialog
      trigger={
        <ActionButton icon={<Icon icon={faPlus} />}>
          {t("infrastructure.submitInfrastructure")}
        </ActionButton>
      }
    >
      <h1>Skicka in grejer</h1>
      <TypeInput
        onTypeSelected={(type) => setData({ ...data, type })}
        type={data.type}
      />
      <SubtypeInput
        onSubtypeSelected={(subtype) => setData({ ...data, subtype })}
        type={data.type}
        subtype={data.subtype}
      />
      <LocationInput
        onLocationChanged={(longitude, latitude) =>
          setData({ ...data, longitude, latitude })
        }
      />
    </Dialog>
  );
};

export default SubmissionForm;

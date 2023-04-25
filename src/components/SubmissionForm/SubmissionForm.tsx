import { faPlus } from "@fortawesome/free-solid-svg-icons";
import { useMutation } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { ActionButton, Button } from "../../common/buttons";
import { Dialog, Icon } from "../../common/components";
import CapacityInput from "./CapacityInput";
import LocationInput from "./LocationInput";
import OperationalInput from "./OperationalInput";
import PublicInput from "./PublicInput";
import SubtypeInput from "./SubtypeInput";
import TypeInput from "./TypeInput";
import WebsiteInput from "./WebsiteInput";
import humps from "humps";

export type InfrastructureSubmission = {
  name: string;
  capacity: number;
  latitude: number;
  longitude: number;
  operationalFromYear?: number;
  website?: string;
  operational: boolean;
  public: boolean;
  type: "hydrogen" | "electricity";
  subtype: "compressed" | "liquid" | "land_current" | "charging" | "vessel";
};

const SubmissionForm = () => {
  const { t } = useTranslation();
  const [data, setData] = useState<Partial<InfrastructureSubmission>>({});

  const {
    mutate,
    isError,
    status,
    error,
    reset: resetMutation,
  } = useMutation((data: InfrastructureSubmission) =>
    fetch("/api/infrastructure", {
      method: "POST",
      body: humps.decamelize(JSON.stringify(data)),
      headers: {
        "Content-Type": "application/json",
      },
    }).then((res) => {
      if (res.ok) {
        setData({});
      } else {
        return Promise.reject(res.statusText);
      }
      return res.json();
    })
  );

  // FOR DEBUGGING, REMOVE ME
  useEffect(() => {
    console.log(data);
  }, [data]);

  console.log(status);

  return (
    <Dialog
      onOpenChange={() => {
        setData({});
        resetMutation();
      }}
      trigger={
        <ActionButton icon={<Icon icon={faPlus} />}>
          {t("infrastructure.submitInfrastructure")}
        </ActionButton>
      }
    >
      {status === "loading" && <p>Laddar....</p>}
      {status === "success" && <p>Bra jobbat!</p>}
      {(status === "idle" || status === "error") && (
        <>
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
              setData({
                ...data,
                longitude,
                latitude,
              })
            }
            longitude={data.longitude}
            latitude={data.latitude}
          />
          <OperationalInput
            operational={data.operational}
            operationalFromYear={data.operationalFromYear}
            onInputChanged={(operationalFromYear, operational) =>
              setData({
                ...data,
                operational,
                operationalFromYear: operationalFromYear ?? undefined,
              })
            }
          />
          <CapacityInput
            capacity={data.capacity}
            type={data.type}
            subtype={data.subtype}
            onCapacityChanged={(capacity) => setData({ ...data, capacity })}
          />
          <PublicInput
            public={data.public}
            onPublicChanged={(isPublic) =>
              setData({ ...data, public: isPublic })
            }
          />
          <WebsiteInput
            website={data.website}
            onWebsiteChanged={(website) => setData({ ...data, website })}
          />
          <Button
            variant="primary"
            disabled={Object.values(data).some((val) => val === undefined)}
            onClick={() => mutate(data as InfrastructureSubmission)}
          >
            SKICKA
          </Button>
          {isError && <p>Kasst jobbat: {error + ""}</p>}
        </>
      )}
    </Dialog>
  );
};

export default SubmissionForm;

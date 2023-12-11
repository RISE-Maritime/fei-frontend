import { faPlus } from "@fortawesome/free-solid-svg-icons";
import { useMutation } from "@tanstack/react-query";
import { useContext, useState } from "react";
import { useTranslation } from "react-i18next";
import { Button, IconButton } from "../../common/buttons";
import { Dialog } from "../../common/components";
import CapacityInput from "./CapacityInput";
import LocationInput from "./LocationInput";
import OperationalInput from "./OperationalInput";
import PublicInput from "./PublicInput";
import SubtypeInput from "./SubtypeInput";
import TypeInput from "./TypeInput";
import WebsiteInput from "./WebsiteInput";
import humps from "humps";
import HeaderComponent from "../../common/text/Header";
import styled from "styled-components/macro";
import { LocationSelectionContext } from "./contexts/LocationSelectionHandler";
import NameInput from "./NameInput";
import Section from "./Section";
import { Checkbox, Input } from "../../common/input";
import { Flex, Grid } from "../../common/containers";
import Label from "../../common/input/Label";

export type InfrastructureSubmission = {
  name: string;
  capacity: number;
  latitude: number;
  longitude: number;
  operationalFromYear: number;
  website: string;
  contactName: string;
  contactEmail: string;
  gdprAccept: boolean | "indeterminate";
  operational: boolean;
  public: "yes" | "no";
  type: "hydrogen" | "electricity";
  subtype: "compressed" | "liquid" | "land current" | "charging" | "vessel";
};

const initialState = {
  name: undefined,
  operational: false,
  public: undefined,
  capacity: undefined,
  latitude: undefined,
  longitude: undefined,
  operationalFromYear: undefined,
  website: "",
  type: undefined,
  subtype: undefined,
  contactName: "",
  contactEmail: "",
  gdprAccept: undefined,
};

const SubmissionForm = () => {
  const { t } = useTranslation();
  const [data, setData] =
    useState<Partial<InfrastructureSubmission>>(initialState);
  const { isSelectingLocation, cancelSelection } = useContext(
    LocationSelectionContext
  );
  const [open, setOpen] = useState(false);

  const {
    mutate,
    isError,
    status,
    error,
    reset: resetMutation,
  } = useMutation((data: InfrastructureSubmission) => {
    console.log(data);
    return fetch("/api/infrastructure", {
      method: "POST",
      body: JSON.stringify(humps.decamelizeKeys(data)),
      headers: {
        "Content-Type": "application/json",
      },
    }).then((res) => {
      if (res.ok) {
        setData(initialState);
      } else {
        return Promise.reject(`${res.status} - ${res.statusText}`);
      }
      return res.json();
    });
  });

  return (
    <Dialog
      open={open && !isSelectingLocation}
      onOpenChange={(open) => {
        setData(initialState);
        resetMutation();
        if (open) {
          cancelSelection?.();
        }
        setOpen(open);
      }}
      trigger={
        <IconButton
          variant="primary"
          children={t("infrastructure.submitInfrastructure")}
          icon={faPlus}
        />
      }
    >
      <>
        <HeaderComponent type="h2">
          {t("infrastructure.submitInfrastructure")}
        </HeaderComponent>
        {status === "success" && (
          <p>{t("infrastructure.submitInfrastructureSuccess")}</p>
        )}
        {status !== "success" && (
          <>
            <p>{t("infrastructure.submitInfrastructureDescription")}</p>
            <Section step={1} header={t("infrastructure.nameHeading")}>
              <NameInput
                name={data.name}
                onNameChanged={(name) => setData({ ...data, name })}
              />
            </Section>
            <Section step={2} header={t("infrastructure.typeHeading")}>
              <TypeInput
                onTypeSelected={(type) => setData({ ...data, type })}
                type={data.type}
              />
            </Section>
            <Section step={3} header={t("infrastructure.subtypeHeading")}>
              <SubtypeInput
                onSubtypeSelected={(subtype) => setData({ ...data, subtype })}
                type={data.type}
                subtype={data.subtype}
              />
            </Section>
            <Section step={4} header={t("infrastructure.locationHeading")}>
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
            </Section>
            <Section step={5} header={t("infrastructure.operationalHeading")}>
              <OperationalInput
                operational={data.operational}
                operationalFromYear={data.operationalFromYear ?? undefined}
                onOperationalSelected={(operational) =>
                  setData({ ...data, operational })
                }
                onInputChanged={(operationalFromYear) =>
                  setData({
                    ...data,
                    operationalFromYear: operationalFromYear ?? undefined,
                  })
                }
              />
            </Section>
            <Section step={6} header={t("infrastructure.capacityHeading")}>
              <CapacityInput
                capacity={data.capacity}
                type={data.type}
                subtype={data.subtype}
                onCapacityChanged={(capacity) => setData({ ...data, capacity })}
              />
            </Section>
            <Section step={7} header={t("infrastructure.publicHeading")}>
              <PublicInput
                public={data.public}
                onPublicSelected={(isPublic) =>
                  setData({ ...data, public: isPublic })
                }
              />
            </Section>
            <Section step={8} header={t("infrastructure.websiteHeading")}>
              <WebsiteInput
                website={data.website ?? undefined}
                onWebsiteChanged={(website) => setData({ ...data, website })}
              />
            </Section>
            <Section step={9} header={t("infrastructure.contactHeading")}>
              <Grid gap="lg" columnsTemplate="1fr 1fr 1fr">
                <Label label={t("infrastructure.contactName")}>
                  <Input
                    type="text"
                    value={data.contactName}
                    onChange={(e) =>
                      setData({ ...data, contactName: e.target.value })
                    }
                  />
                </Label>
                <Label label={t("infrastructure.contactEmail")}>
                  <Input
                    type="text"
                    value={data.contactEmail}
                    onChange={(e) =>
                      setData({ ...data, contactEmail: e.target.value })
                    }
                  />
                </Label>
              </Grid>
              <Grid gap="lg" columnsTemplate="1fr">
                <GdprWrapper column gap="sm">
                  <Checkbox
                    id="gdpr_accept"
                    onCheckedChange={(checked) =>
                      setData({ ...data, gdprAccept: checked })
                    }
                    checked={data.gdprAccept === true}
                    label={t("infrastructure.gdprCheckbox")}
                  />
                  <p>{t("infrastructure.gdprExplanation")}</p>
                </GdprWrapper>
              </Grid>
            </Section>

            <ButtonWrapper>
              <Button
                variant="cancel"
                onClick={() => {
                  setData({});
                  setOpen(false);
                }}
              >
                {t("actions.cancel")}
              </Button>
              <Button
                variant="primary"
                disabled={Object.values(data).some((val) => val === undefined)}
                onClick={() => mutate(data as InfrastructureSubmission)}
              >
                {t("actions.submit")}
              </Button>
            </ButtonWrapper>
            {isError && (
              <p>
                {t("general.error")}: {error as string}
              </p>
            )}
          </>
        )}
      </>
    </Dialog>
  );
};

const ButtonWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  margin-top: ${({ theme }) => theme.spacing.lg};
`;

const GdprWrapper = styled(Flex)`
  padding-top: ${({ theme }) => theme.spacing.sm};
`;

export default SubmissionForm;

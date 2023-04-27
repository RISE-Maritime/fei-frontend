import { faPlus } from "@fortawesome/free-solid-svg-icons";
import { useMutation } from "@tanstack/react-query";
import { useContext, useState } from "react";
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
import HeaderComponent from "../../common/text/Header";
import styled from "styled-components/macro";
import { LocationSelectionContext } from "./contexts/LocationSelectionHandler";
import NameInput from "./NameInput";

export type InfrastructureSubmission = {
  name: string;
  capacity: number;
  latitude: number;
  longitude: number;
  operationalFromYear: number | null;
  website: string | null;
  operational: boolean;
  public: boolean;
  type: "hydrogen" | "electricity";
  subtype: "compressed" | "liquid" | "land_current" | "charging" | "vessel";
};

const SubmissionForm = () => {
  const { t } = useTranslation();
  const [data, setData] = useState<Partial<InfrastructureSubmission>>({
    operationalFromYear: null,
    website: null,
  });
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
    return fetch("/api/infrastructure", {
      method: "POST",
      body: humps.decamelize(JSON.stringify(data)),
      headers: {
        "Content-Type": "application/json",
      },
    }).then((res) => {
      console.log(humps.decamelize(JSON.stringify(data)));
      if (res.ok) {
        setData({});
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
        setData({});
        resetMutation();
        if (open) {
          cancelSelection?.();
        }
        setOpen(open);
      }}
      trigger={
        <ActionButton icon={<Icon icon={faPlus} />}>
          {t("infrastructure.submitInfrastructure")}
        </ActionButton>
      }
    >
      <>
        <HeaderComponent type="h2">
          {t("infrastructure.submitInfrastructure")}
        </HeaderComponent>
        <p>{t("infrastructure.submitInfrastructureDescription")}</p>
        {status === "success" && (
          <p>{t("infrastructure.submitInfrastructureSuccess")}</p>
        )}
        <Section>
          <SectionHeader>
            <StepIndicator>1</StepIndicator>
            <HeaderComponent type="h3">
              {t("infrastructure.nameHeading")}
            </HeaderComponent>
          </SectionHeader>
          <SectionContent>
            <NameInput
              name={data.name}
              onNameChanged={(name) => setData({ ...data, name })}
            />
          </SectionContent>
        </Section>

        <Section>
          <SectionHeader>
            <StepIndicator>2</StepIndicator>
            <HeaderComponent type="h3">
              {t("infrastructure.typeHeading")}
            </HeaderComponent>
          </SectionHeader>
          <SectionContent>
            <TypeInput
              onTypeSelected={(type) => setData({ ...data, type })}
              type={data.type}
            />
          </SectionContent>
        </Section>

        <Section>
          <SectionHeader>
            <StepIndicator>3</StepIndicator>
            <HeaderComponent type="h3">
              {t("infrastructure.subtypeHeading")}
            </HeaderComponent>
          </SectionHeader>
          <SectionContent>
            <SubtypeInput
              onSubtypeSelected={(subtype) => setData({ ...data, subtype })}
              type={data.type}
              subtype={data.subtype}
            />
          </SectionContent>
        </Section>

        <Section>
          <SectionHeader>
            <StepIndicator>4</StepIndicator>
            <HeaderComponent type="h3">
              {t("infrastructure.locationHeading")}
            </HeaderComponent>
          </SectionHeader>
          <SectionContent>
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
          </SectionContent>
        </Section>

        <Section>
          <SectionHeader>
            <StepIndicator>5</StepIndicator>
            <HeaderComponent type="h3">
              {t("infrastructure.operationalHeading")}
            </HeaderComponent>
          </SectionHeader>
          <SectionContent>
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
          </SectionContent>
        </Section>

        <Section>
          <SectionHeader>
            <StepIndicator>6</StepIndicator>
            <HeaderComponent type="h3">
              {t("infrastructure.capacityHeading")}
            </HeaderComponent>
          </SectionHeader>
          <SectionContent>
            <CapacityInput
              capacity={data.capacity}
              type={data.type}
              subtype={data.subtype}
              onCapacityChanged={(capacity) => setData({ ...data, capacity })}
            />
          </SectionContent>
        </Section>

        <Section>
          <SectionHeader>
            <StepIndicator>7</StepIndicator>
            <HeaderComponent type="h3">
              {t("infrastructure.publicHeading")}
            </HeaderComponent>
          </SectionHeader>
          <SectionContent>
            <PublicInput
              public={data.public}
              onPublicChanged={(isPublic) =>
                setData({ ...data, public: isPublic })
              }
            />
          </SectionContent>
        </Section>

        <Section>
          <SectionHeader>
            <StepIndicator>8</StepIndicator>
            <HeaderComponent type="h3">
              {t("infrastructure.websiteHeading")}
            </HeaderComponent>
          </SectionHeader>
          <SectionContent>
            <WebsiteInput
              website={data.website ?? undefined}
              onWebsiteChanged={(website) => setData({ ...data, website })}
            />
          </SectionContent>
        </Section>

        <ButtonWrapper>
          <Button
            variant="cancel"
            onClick={() => mutate(data as InfrastructureSubmission)}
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
    </Dialog>
  );
};

const Section = styled.div`
  margin-top: ${({ theme }) => theme.spacing.md};
`;

const StepIndicator = styled.div`
  border-radius: 2rem;
  width: ${({ theme }) => theme.spacing.lg};
  height: ${({ theme }) => theme.spacing.lg};
  margin-right: ${({ theme }) => theme.spacing.default};
  background-color: ${({ theme }) => theme.colors.primary};
  line-height: ${({ theme }) => theme.spacing.lg};
  text-align: center;
  color: ${({ theme }) => theme.colors.white};
`;

const SectionHeader = styled.div`
  display: flex;
  align-items: center;
`;

const SectionContent = styled.div`
  margin-top: ${({ theme }) => theme.spacing.default};
  margin-left: ${({ theme }) => theme.spacing.xl};
`;

const ButtonWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  margin-top: ${({ theme }) => theme.spacing.lg};
`;

export default SubmissionForm;

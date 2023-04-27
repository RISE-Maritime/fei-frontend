import { faPlusSquare } from "@fortawesome/free-solid-svg-icons";
import React, { memo, useCallback, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useMap } from "react-map-gl";
import { useRecoilValue } from "recoil";
import styled from "styled-components/macro";
import { ActionButton } from "../../../common/buttons";
import { Icon } from "../../../common/components";
import { Flex } from "../../../common/containers";
import SubmissionForm from "../../../components/SubmissionForm/SubmissionForm";
import {
  InfrastructureInstallation,
  infrastructureState,
} from "../../../recoil/atoms";
import useFilter from "../useFilter";
import useInstallationSelection from "../useInstallationSelection";
import ActiveFilters from "./ActiveFilters";
import Installation from "./Installation";
import InstallationFilters from "./InstallationFilters";

type Props = {};

let initiated = false;

const Installations: React.FC<Props> = (props) => {
  const {
    deselectInstallation,
    selectInstallation,
    isInstallationSelected,
    selectedInstallation,
  } = useInstallationSelection();
  const { t } = useTranslation();
  const { map } = useMap();
  const { isAnyFilterActive, isFilterActive } = useFilter();

  const infrastructure = Object.values(useRecoilValue(infrastructureState));

  const onMapBounds = useCallback(
    (installation: InfrastructureInstallation) =>
      map &&
      map.getBounds().contains([installation.longitude, installation.latitude]),
    [map]
  );

  const [visibleInfrastructure, setVisibleInfrastructure] = useState<
    InfrastructureInstallation[]
  >(infrastructure.filter(onMapBounds));

  useEffect(() => {
    if (!initiated && infrastructure.length > 0 && map) {
      setVisibleInfrastructure(infrastructure.filter(onMapBounds));
      initiated = true;
    }
  }, [infrastructure, onMapBounds, setVisibleInfrastructure, map]);

  map?.on("move", () => {
    let visible = infrastructure.filter(onMapBounds);
    if (
      selectedInstallation &&
      !visible.some((vis) => isInstallationSelected(vis.id))
    ) {
      visible = [selectedInstallation, ...visible];
    }
    setVisibleInfrastructure(visible);
  });

  return (
    <Container>
      <Flex align="center" justify="space-between">
        <h4>{t("search.results", { count: visibleInfrastructure.length })}</h4>
        <InstallationFilters />
      </Flex>
      <ActiveFilters />
      <InstallationsContainer>
        {visibleInfrastructure
          .filter(
            (infra) =>
              !isAnyFilterActive() ||
              isInstallationSelected(infra.id) ||
              isFilterActive(
                `${infra.subtype.replace(" ", "")}${infra.type}` as any
              )
          )
          .map((infra) => (
            <Installation
              selectInstallation={selectInstallation}
              deselectInstallation={deselectInstallation}
              selected={isInstallationSelected(infra.id)}
              key={infra.id}
              {...infra}
            />
          ))}
      </InstallationsContainer>
      <SubmissionForm />
    </Container>
  );
};

const Container = styled.section``;
const InstallationsContainer = styled.ul`
  all: unset;
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.sm};
  list-style: none;
  list-style-type: none;

  :not(:last-child) {
    margin-bottom: ${({ theme }) => theme.spacing.default};
  }
`;

export default memo(Installations);

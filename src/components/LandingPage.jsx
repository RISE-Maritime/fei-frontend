import React, { Suspense, useRef } from "react";
import styled from "styled-components/macro";
import { useQuery } from "@tanstack/react-query";
import "maplibre-gl/dist/maplibre-gl.css";
import { useSetRecoilState } from "recoil";
import { infrastructureState } from "../recoil/atoms";
import { MapProvider } from "react-map-gl";
import CalculationHandler from "../features/calculation/contexts/CalculationHandler";
import { useTranslation } from "react-i18next";
import CalculationResult from "../features/calculation/Components/CalculationResult";
import useActiveFunctions from "./Sidemenu/useActiveFunctions";
import LocationSelectionHandler from "./SubmissionForm/contexts/LocationSelectionHandler";
import { useTranslation } from "react-i18next";
import CalculationResult from "../features/calculation/Components/CalculationResult";
import useActiveFunctions from "./Sidemenu/useActiveFunctions";
import Version from "./Sidemenu/Version";
import CalculationNameHandler from "../features/calculation/contexts/CalculationNameHandler";

const LazyMap = React.lazy(() => import("./Map"));
const LazyMenu = React.lazy(() => import("./Sidemenu"));

const LandingPage = () => {
  const containerRef = useRef(null);
  const setInfrastructure = useSetRecoilState(infrastructureState);
  const { isError, data, error } = useQuery(["all_infrastructure"], () =>
    fetch("/api/approved_infrastructure").then((res) => res.json())
  );
  const { isIndexActive } = useActiveFunctions();

  const { t } = useTranslation();

  React.useEffect(() => {
    document.title = t("general.projectName");
  }, [t]);

  React.useEffect(() => {
    // Reduce to save by ID
    if (data && data.length > 0) {
      setInfrastructure(
        data.reduce(
          (acc, installation) => ({ ...acc, [installation.id]: installation }),
          {}
        )
      );
    }
  }, [data, setInfrastructure]);

  if (isError) {
    return <h1>Error: {JSON.stringify(error)}</h1>;
  }

  return (
    <MapProvider>
      <CalculationHandler>
        <LocationSelectionHandler>
          <CalculationNameHandler>
            <Content ref={containerRef}>
              <Suspense>
                <LazyMenu parentRef={containerRef} />
              </Suspense>
              <Suspense>
                <LazyMap infrastructure={data} />
              </Suspense>
              {isIndexActive(2) && (
                <ResultContainer>
                  <CalculationResult />
                </ResultContainer>
              )}
            </Content>
            <Version />
          </CalculationNameHandler>
        </LocationSelectionHandler>
      </CalculationHandler>
    </MapProvider>
  );
};

const Content = styled.main`
  position: relative;
`;

const ResultContainer = styled.div`
  position: absolute;
  top: 10px;
  left: 360px;
  width: 300px;
  background-color: ${({ theme }) => theme.colors.white};
  padding: ${({ theme }) => theme.spacing.sm};
`;

export default LandingPage;

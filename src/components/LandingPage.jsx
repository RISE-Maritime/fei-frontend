import React, { Suspense, useRef } from "react";
import styled from "styled-components/macro";
import { useQuery } from "@tanstack/react-query";
import "maplibre-gl/dist/maplibre-gl.css";
import { useSetRecoilState } from "recoil";
import { infrastructureState } from "../recoil/atoms";
import { MapProvider } from "react-map-gl";
import CalculationHandler from "../features/calculation/contexts/CalculationHandler";

import { useTranslation } from "react-i18next";

const LazyMap = React.lazy(() => import("./Map"));
const LazyMenu = React.lazy(() => import("./Sidemenu"));

const LandingPage = () => {
  const containerRef = useRef(null);
  const setInfrastructure = useSetRecoilState(infrastructureState);
  const { isError, data, error } = useQuery(["all_infrastructure"], () =>
    fetch("/api/approved_infrastructure").then((res) => res.json())
  );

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
    return <h1>Error: {error}</h1>;
  }

  return (
    <MapProvider>
      <CalculationHandler>
        <Content ref={containerRef}>
          <Suspense>
            <LazyMenu parentRef={containerRef} />
          </Suspense>
          <Suspense>
            <LazyMap infrastructure={data} />
          </Suspense>
        </Content>
      </CalculationHandler>
    </MapProvider>
  );
};

const Content = styled.main`
  position: relative;
`;

export default LandingPage;

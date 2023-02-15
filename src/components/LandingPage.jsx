import React, { Suspense, useRef } from "react";
import styled from "styled-components";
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
  const { isLoading, isError, data, error } = useQuery(
    ["all_infrastructure"],
    () => fetch("/api/approved_infrastructure").then((res) => res.json())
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
    // <Container>
    //   <MapProvider>
    //     <CalculationHandler>
    // <OverlayContainer container spacing={2}>
    //   <OverlayItem item xs={4} md={3}>
    //     <TabPanel />
    //   </OverlayItem>
    //   {infrastructureId && (
    //     <OverlayItem item xs={12} sm={5} md={4} lg={3} xl={2}>
    //       <InfrastructureInsight infrastructureId={infrastructureId} />
    //     </OverlayItem>
    //   )}
    //   <OverlayItem item xs={4} md={3}>
    //     <CalculationResult />
    //   </OverlayItem>
    // </OverlayContainer>
    //       <Map infrastructure={data} />
    //     </CalculationHandler>
    //   </MapProvider>
    // </Container>
  );
};

const Content = styled.main`
  position: relative;
`;

export default LandingPage;

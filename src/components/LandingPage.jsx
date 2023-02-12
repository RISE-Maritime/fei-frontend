import React, { Suspense } from "react";
import { Grid, styled } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import "maplibre-gl/dist/maplibre-gl.css";
import { useSetRecoilState } from "recoil";
import { infrastructureState } from "../recoil/atoms";
import InfrastructureInsight from "../features/infrastructure/InfrastructureInsight";
import Map from "./Map";
import TabPanel from "./MainPanel";
import { MapProvider } from "react-map-gl";
import { useMatch } from "react-router-dom";
import CalculationHandler from "../features/calculation/contexts/CalculationHandler";
import CalculationResult from "./Calculation/CalculationResult";
import { useTranslation } from "react-i18next";

const LazyMap = React.lazy(() => import("./Map"));

// const Container = styled("div")`
//   position: relative;
//   height: 100vh;
// `;

// const OverlayContainer = styled(Grid)`
//   position: absolute;
//   top: 0;
//   left: 0;
//   right: 0;
//   padding: 10px;
// `;

// const OverlayItem = styled(Grid)`
//   z-index: 10;
//   height: 100%;
// `;

const LandingPage = () => {
  const setInfrastructure = useSetRecoilState(infrastructureState);
  const { isLoading, isError, data, error } = useQuery(
    ["all_infrastructure"],
    () => fetch("/api/approved_infrastructure").then((res) => res.json())
  );
  const { infrastructureId } = useMatch("/:infrastructureId/")?.params || {};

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
        <Suspense>
          <LazyMap infrastructure={data} />
        </Suspense>
      </CalculationHandler>
    </MapProvider>
    // <Container>
    //   <MapProvider>
    //     <CalculationHandler>
    //       <OverlayContainer container spacing={2}>
    //         <OverlayItem item xs={4} md={3}>
    //           <TabPanel />
    //         </OverlayItem>
    //         {infrastructureId && (
    //           <OverlayItem item xs={12} sm={5} md={4} lg={3} xl={2}>
    //             <InfrastructureInsight infrastructureId={infrastructureId} />
    //           </OverlayItem>
    //         )}
    //         <OverlayItem item xs={4} md={3}>
    //           <CalculationResult />
    //         </OverlayItem>
    //       </OverlayContainer>
    //       <Map infrastructure={data} />
    //     </CalculationHandler>
    //   </MapProvider>
    // </Container>
  );
};

export default LandingPage;

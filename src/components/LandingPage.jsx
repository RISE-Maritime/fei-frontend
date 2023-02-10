import { Grid, styled } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import "maplibre-gl/dist/maplibre-gl.css";
import * as React from "react";
import { useSetRecoilState } from "recoil";
import { infrastructureState } from "../recoil/atoms";
import InfrastructureInsight from "./InfrastructureInsight";
import Map from "./Map";
import TabPanel from "./MainPanel";
import { MapProvider } from "react-map-gl";
import { useMatch } from "react-router-dom";
import CalculationHandler from "../features/calculation/contexts/CalculationHandler";
import CalculationResult from "./Calculation/CalculationResult";
import Layout from "./Layout";
import Header from "./Header";
import { useTranslation } from "react-i18next";

const Container = styled("div")`
  position: relative;
  height: 100vh;
`;

const OverlayContainer = styled(Grid)`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  padding: 10px;
`;

const OverlayItem = styled(Grid)`
  z-index: 10;
  height: 100%;
`;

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

  if (isLoading) {
    return <h1>Loading ...</h1>;
  }
  if (isError) {
    return <h1>Error: {error}</h1>;
  }

  return (
    <MapProvider>
      <CalculationHandler>
        <Layout>
          <Header />
          <Map infrastructure={data} />
        </Layout>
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

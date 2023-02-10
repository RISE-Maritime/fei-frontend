import * as React from "react";
import { Admin, Resource } from "react-admin";
import { RecoilRoot } from "recoil";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import jsonServerProvider from "ra-data-json-server";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import UserIcon from "@mui/icons-material/Group";
import { ThemeProvider } from "styled-components";

import {
  InfrastructureList,
  InfrastructureEdit,
  InfrastructureCreate,
} from "./components/Infrastructure";
import LandingPage from "./components/LandingPage";
import theme from "./theme";

function NoMatch() {
  let location = useLocation();

  return (
    <div>
      <h3>
        No match for <code>{location.pathname}</code>
      </h3>
    </div>
  );
}

const dataProvider = jsonServerProvider(
  window.location.protocol + "//" + window.location.host + "/api"
);
const ReactAdmin = () => {
  return (
    <Admin basename="/admin" dataProvider={dataProvider}>
      <Resource
        name="infrastructure"
        list={InfrastructureList}
        icon={UserIcon}
        edit={InfrastructureEdit}
        create={InfrastructureCreate}
      />{" "}
      : null
    </Admin>
  );
};

const queryClient = new QueryClient();

const App = () => (
  <RecoilRoot>
    <QueryClientProvider client={queryClient}>
      <ThemeProvider theme={theme}>
        <BrowserRouter>
          <Routes>
            <Route path="/admin/*" element={<ReactAdmin />} />
            <Route path="/*" element={<LandingPage />} />
            <Route path="*" element={<NoMatch />} />
          </Routes>
        </BrowserRouter>
      </ThemeProvider>
    </QueryClientProvider>
  </RecoilRoot>
);

export default App;

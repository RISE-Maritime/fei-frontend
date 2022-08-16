import * as React from "react";
import {Admin, Resource} from 'react-admin';
import {RecoilRoot} from 'recoil';
import {
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query'
import jsonServerProvider from 'ra-data-json-server';
import {
  BrowserRouter,
  Routes, 
  Route
} from 'react-router-dom';
import UserIcon from '@mui/icons-material/Group';


import { InfrastructureList } from './infrastructure';
import LandingPage from './LandingPage';

const dataProvider = jsonServerProvider('http://localhost:8000');
const ReactAdmin = () => {
  return (
    <Admin basename="/admin" dataProvider={dataProvider}>
      <Resource name="infrastructure" list={InfrastructureList} icon={UserIcon}/> : null
    </Admin>
  )
};

const queryClient = new QueryClient()

const App = () => (
  <RecoilRoot>
    <QueryClientProvider client={queryClient}>
    <BrowserRouter>
      <Routes>
        <Route path="/admin/*" element={<ReactAdmin />} />
        <Route path="/" element={<LandingPage />} />
      </Routes>
    </BrowserRouter>
    </QueryClientProvider>
  </RecoilRoot>
)


export default App;
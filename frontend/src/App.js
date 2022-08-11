import * as React from "react";
import {Admin, Resource} from 'react-admin';
import jsonServerProvider from 'ra-data-json-server';
import {
  BrowserRouter,
  Routes, 
  Route
} from 'react-router-dom';
import UserIcon from '@mui/icons-material/Group';


import { InfrastructureList } from './infrastructure';
import { LandingPage } from './LandingPage';
import { Example } from "./example";

const dataProvider = jsonServerProvider('http://localhost:8000');
const ReactAdmin = () => {
  return (
    <Admin basename="/admin" dataProvider={dataProvider}>
      <Resource name="infrastructure" list={InfrastructureList} icon={UserIcon}/> : null
    </Admin>
  )
};


const App = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/admin/*" element={<ReactAdmin />} />
      <Route path="/" element={<LandingPage />} />
    </Routes>
  </BrowserRouter>
)


export default App;
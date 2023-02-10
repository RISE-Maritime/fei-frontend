import React from "react";
import jsonServerProvider from "ra-data-json-server";
import { Admin, Resource } from "react-admin";
import {
  InfrastructureList,
  InfrastructureEdit,
  InfrastructureCreate,
} from "../../components/Infrastructure";
import UserIcon from "@mui/icons-material/Group";

const dataProvider = jsonServerProvider(
  window.location.protocol + "//" + window.location.host + "/api"
);
const ReactAdmin: React.FC<{}> = () => {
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

export default ReactAdmin;

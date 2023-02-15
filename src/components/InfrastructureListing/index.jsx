import { Divider } from "@mui/material";
import Filter from "./Filter";
import InfrastructureList from "./InfrastructureList";

export default function InfrastructureListing({}) {
  return (
    <div>
      <Filter />
      <Divider />
      <InfrastructureList />
    </div>
  );
}

import {
  List,
  ListItemIcon,
  ListItemText,
  MenuItem,
  styled,
  Typography,
} from "@mui/material";
import { useState } from "react";
import { useMap } from "react-map-gl";
import { Link, useMatch } from "react-router-dom";
import { useRecoilValue } from "recoil";
import { infrastructureState } from "../../recoil/atoms";
import { getTypeName } from "../../util/translations";
import InfrastructureIcon from "../../features/infrastructure/components/InfrastructureIcon";

// const example = {
//   id: 1,
//   name: "Test änna",
//   capacity: 100,
//   operational: false,
//   public: true,
//   operational_from_year: 2024,
//   latitude: 57,
//   longitude: 11,
//   type: "hydrogen",
//   subtype: "compressed",
//   website: "test.se",
//   email: "test@test.se",
//   telephone: "1234",
//   approved: true,
// };

const InvisibleLink = styled(Link)`
  text-decoration: none;
  color: inherit;
`;

export default function InfrastructureList({}) {
  const infrastructure = Object.values(useRecoilValue(infrastructureState));
  const [visibleInfrastructure, setVisibleInfrastructure] = useState([]);
  const { map } = useMap();
  const { infrastructureId } = useMatch("/:infrastructureId/")?.params || {};

  const onMapBounds = (installation) =>
    map &&
    map.getBounds().contains([installation.longitude, installation.latitude]);

  map?.on("move", () =>
    setVisibleInfrastructure(infrastructure.filter(onMapBounds))
  );

  if (visibleInfrastructure.length === 0) {
    return (
      <Typography fontStyle="italic" variant="caption">
        Inga installationer hittades här
      </Typography>
    );
  }

  return (
    <List dense>
      {visibleInfrastructure.map((installation) => (
        <InvisibleLink key={installation.id} to={`/${installation.id}`}>
          <MenuItem selected={String(installation.id) === infrastructureId}>
            <ListItemIcon>
              <InfrastructureIcon
                color={installation.operational ? "success" : undefined}
                {...installation}
              />
            </ListItemIcon>
            <ListItemText
              primary={installation.name}
              secondary={getTypeName(installation)}
            />
          </MenuItem>
        </InvisibleLink>
      ))}
    </List>
  );
}

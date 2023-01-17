import styled from "@emotion/styled";
import { FormLabel, Input } from "@mui/material";
import React, { memo } from "react";
import { Popup } from "react-map-gl";
import { VoyageLeg } from "../../features/calculation/types/calculationTypes";

interface Props {
  coord: { lng: number; lat: number };
  voyageLeg: Partial<VoyageLeg>;
  onSetVoyageInformation: (index: number, updated: Partial<VoyageLeg>) => void;
  index: number;
}

const CalculationPopup: React.FC<Props> = ({
  coord,
  voyageLeg,
  onSetVoyageInformation,
  index,
}) => {
  return (
    <Popup
      closeButton={false}
      closeOnClick={false}
      longitude={coord.lng}
      latitude={coord.lat}
    >
      <InputContainer>
        <div>
          <FormLabel sx={{ fontSize: "12px" }}>Djupg.</FormLabel>
          <Input
            sx={{
              fontSize: "12px",
              marginRight: "2px",
            }}
            size="small"
            type="number"
            value={voyageLeg.depth ?? ""}
            placeholder="m"
            onChange={(e) =>
              onSetVoyageInformation(index, {
                ...voyageLeg,
                depth: Math.min(
                  Number.parseFloat(
                    e.target.value === "" ? "0" : e.target.value ?? "0"
                  ) ?? 0,
                  25
                ),
              })
            }
          />
        </div>
        <div>
          <FormLabel sx={{ fontSize: "12px" }}>Hast.</FormLabel>
          <Input
            sx={{
              fontSize: "12px",
            }}
            size="small"
            type="number"
            placeholder="kn"
            value={voyageLeg.speed ?? ""}
            onChange={(e) =>
              onSetVoyageInformation(index, {
                ...voyageLeg,
                speed: Math.min(
                  Number.parseFloat(
                    e.target.value === "" ? "0" : e.target.value ?? "0"
                  ) ?? 0,
                  50
                ),
              })
            }
          />
        </div>
      </InputContainer>
    </Popup>
  );
};

const InputContainer = styled("div")`
  display: flex;
  max-width: 100px;
`;

export default memo(
  CalculationPopup
  // (prev, next) =>
  //   prev.coord.lat !== next.coord.lat &&
  //   prev.coord.lng !== next.coord.lng &&
  //   prev.voyageLeg.depth !== next.voyageLeg?.depth &&
  //   prev.voyageLeg.speed !== next.voyageLeg.speed
);

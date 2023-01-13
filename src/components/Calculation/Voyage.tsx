import React from "react";
import {
  Fab,
  FormControlLabel,
  IconButton,
  Input,
  Stack,
  styled,
  Typography,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import ClearIcon from "@mui/icons-material/Clear";
import {
  VoyageData,
  VoyageLeg,
} from "../../features/calculation/types/calculationTypes";

interface Props {
  setVoyageInformation: (index: number, leg: Partial<VoyageLeg>) => void;
  addVoyageLeg: () => void;
  removeVoyageLeg: (index: number) => void;
  voyageLegs: Array<Partial<VoyageLeg>>;
  voyageSummary: Partial<VoyageData>;
  setVoyageSummary: (field: keyof VoyageData, value: number) => void;
}

const Voyage: React.FC<Props> = ({
  voyageLegs: voyageInformation = [],
  setVoyageInformation,
  addVoyageLeg,
  removeVoyageLeg,
  voyageSummary,
  setVoyageSummary,
}) => {
  if (voyageInformation.length <= 0) {
    return (
      <Container>
        <Stack alignItems="center" spacing={3}>
          <Typography>Inga distanser hittade</Typography>
          <Fab color="primary" onClick={addVoyageLeg}>
            <AddIcon />
          </Fab>
        </Stack>
      </Container>
    );
  }

  return (
    <Container>
      <SummaryContainer>
        <FormControlLabel
          label="Förankrad"
          labelPlacement="top"
          sx={{ paddingLeft: "4px" }}
          control={
            <Input
              onChange={(e) =>
                setVoyageSummary(
                  "time_at_berth",
                  Math.min(Number.parseFloat(e.target.value), 24 * 365)
                )
              }
              type="number"
              size="small"
              value={voyageSummary.time_at_berth ?? ""}
              placeholder="Hr"
            />
          }
        />
        <FormControlLabel
          label="Vid kaj"
          labelPlacement="top"
          control={
            <Input
              onChange={(e) =>
                setVoyageSummary(
                  "time_anchored",
                  Math.min(Number.parseFloat(e.target.value), 24 * 365)
                )
              }
              sx={{ paddingLeft: "4px" }}
              type="number"
              size="small"
              value={voyageSummary.time_anchored ?? ""}
              placeholder="Hr"
            />
          }
        />
      </SummaryContainer>
      <Table>
        <Header>Längd</Header>
        <Header>Djupg.</Header>
        <Header>Hast.</Header>
        <Header></Header>
        {voyageInformation.map((voyage, i) => (
          <React.Fragment key={i}>
            <Input
              type="number"
              size="small"
              onChange={(e) =>
                setVoyageInformation(i, {
                  ...voyage,
                  length: Number.parseFloat(e.target.value ?? "0") ?? 0,
                })
              }
              value={voyage.length ?? ""}
              placeholder="nm"
            />
            <Input
              type="number"
              size="small"
              onChange={(e) =>
                setVoyageInformation(i, {
                  ...voyage,
                  depth: Math.min(
                    Number.parseFloat(e.target.value ?? "0") ?? 0,
                    25
                  ),
                })
              }
              value={voyage.depth ?? ""}
              placeholder="m"
            />
            <Input
              type="number"
              size="small"
              onChange={(e) =>
                setVoyageInformation(i, {
                  ...voyage,
                  speed: Math.min(
                    Number.parseFloat(e.target.value ?? "0") ?? 0,
                    50
                  ),
                })
              }
              value={voyage.speed ?? ""}
              placeholder="kn"
            />
            <IconButton size="small" onClick={() => removeVoyageLeg(i)}>
              <ClearIcon />
            </IconButton>
          </React.Fragment>
        ))}
      </Table>
      <Stack alignItems="center">
        <Fab color="primary" onClick={addVoyageLeg}>
          <AddIcon />
        </Fab>
      </Stack>
    </Container>
  );
};

const Container = styled("div")`
  padding-top: 20px;
  min-height: 400px;
  display: flex;
  flex-direction: column;
  align-items: stretch;
`;

const Table = styled("div")`
  width: 100%;
  display: grid;
  grid-template-columns: 1fr 1fr 1fr 30px;
  row-gap: 2px;
  column-gap: 40px;
  padding-bottom: 10px;
  align-items: top;
`;

const Header = styled("span")`
  font-size: 14px;
  font-weight: 600;
`;

const SummaryContainer = styled("div")`
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  align-items: center;
  padding-bottom: 20px;
`;

export default Voyage;

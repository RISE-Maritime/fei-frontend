import React, { useMemo } from "react";
import {
  Fab,
  FormControlLabel,
  FormLabel,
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
  editingVoyage: boolean;
  setEditingVoyage: (editing: boolean) => void;
}

const Voyage: React.FC<Props> = ({
  voyageLegs: voyageInformation = [],
  setVoyageInformation,
  addVoyageLeg,
  removeVoyageLeg,
  voyageSummary,
  setVoyageSummary,
  editingVoyage,
  setEditingVoyage,
}) => {
  const fabMenu = useMemo(
    () => (
      <Stack
        sx={{ mt: 4 }}
        direction="row"
        alignItems="center"
        justifyContent="center"
      >
        <Fab
          sx={{ mr: 2 }}
          disabled={editingVoyage && voyageInformation.length > 0}
          color="primary"
          variant="extended"
          onClick={() => {
            setEditingVoyage(false);
            addVoyageLeg();
          }}
        >
          <AddIcon sx={{ mr: 1 }} />
          Lägg till i lista
        </Fab>
        <Fab
          disabled={voyageInformation.length > 0 && !editingVoyage}
          color="secondary"
          variant="extended"
          onClick={() => {
            setEditingVoyage(true);
          }}
        >
          <AddIcon sx={{ mr: 1 }} />
          {editingVoyage ? "Använder karta" : "Använd karta"}
        </Fab>
      </Stack>
    ),
    [addVoyageLeg, editingVoyage, setEditingVoyage, voyageInformation.length]
  );

  if (voyageInformation.length <= 0) {
    return (
      <Container>
        <Stack alignItems="center" spacing={3}>
          <Typography>Inga distanser hittade</Typography>
          {fabMenu}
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
              disabled={editingVoyage}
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
            <IconButton
              disabled={editingVoyage}
              size="small"
              onClick={() => removeVoyageLeg(i)}
            >
              <ClearIcon />
            </IconButton>
          </React.Fragment>
        ))}
      </Table>
      {fabMenu}
    </Container>
  );
};

const Container = styled("div")`
  padding-top: 20px;
  min-height: 400px;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  margin-right: 20px;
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

const Header = styled(FormLabel)`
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

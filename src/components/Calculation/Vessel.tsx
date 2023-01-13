import React from "react";
import {
  Checkbox,
  FormControlLabel,
  ListSubheader,
  MenuItem,
  Select,
  Slider,
  Stack,
  styled,
  TextField,
} from "@mui/material";
import {
  ENGINE_AGE,
  ENGINE_FUEL_TYPES,
  ENGINE_TYPES,
  VESSEL_TYPE,
} from "../../features/calculation/model/vesselInformation";
import { CalculationVessel } from "../../features/calculation/types/calculationTypes";

interface Props {
  data: Partial<CalculationVessel>;
  enabled: boolean;
  setEnabled: (enabled: boolean) => void;
  updateData: (key: keyof CalculationVessel, value: any) => void;
}

const Vessel: React.FC<Props> = ({ data, updateData, enabled, setEnabled }) => {
  return (
    <Stack>
      <FormControlLabel
        label="Längd (m)"
        labelPlacement="top"
        control={
          <Slider
            value={data.length ?? 0}
            size="small"
            step={0.5}
            min={0}
            max={150}
            onChange={(_, value) => updateData("length", value)}
            valueLabelDisplay="on"
          />
        }
      />
      <FormControlLabel
        label="Bredd (m)"
        labelPlacement="top"
        control={
          <Slider
            value={data.beam ?? 0}
            size="small"
            step={0.5}
            min={0}
            max={20}
            onChange={(_, value) => updateData("beam", value)}
            valueLabelDisplay="on"
          />
        }
      />
      <FormControlLabel
        label="Hastighet (kn)"
        labelPlacement="top"
        control={
          <Slider
            value={data.design_speed ?? 0}
            size="small"
            step={0.5}
            min={0}
            max={50}
            onChange={(_, value) => updateData("design_speed", value)}
            valueLabelDisplay="on"
          />
        }
      />
      <FormControlLabel
        value={data.design_draft ?? 0}
        label="Djupgående (m)"
        labelPlacement="top"
        control={
          <Slider
            value={data.design_draft ?? 0}
            size="small"
            step={0.1}
            min={0}
            max={25}
            onChange={(_, value) => updateData("design_draft", value)}
            valueLabelDisplay="on"
          />
        }
      />
      <Stack
        sx={(theme) => ({
          direction: "column",
          justifyContent: "center",
          [theme.breakpoints.down("xl")]: { alignItems: "center" },
          [theme.breakpoints.up("xl")]: {
            flexDirection: "row",
          },
        })}
        spacing={1}
      >
        <HalfWidthLabel
          label="Dubbelsidad"
          labelPlacement="top"
          control={
            <Checkbox
              checked={data.double_ended ?? false}
              onChange={(_, checked) => updateData("double_ended", checked)}
            />
          }
        />
        <HalfWidthLabel
          label="Antal motorer"
          labelPlacement="top"
          control={
            <Slider
              value={data.number_of_propulsion_engines ?? 0}
              size="small"
              step={1}
              min={1}
              max={2}
              onChange={(_, value) =>
                updateData("number_of_propulsion_engines", value)
              }
              valueLabelDisplay="auto"
            />
          }
        />
      </Stack>

      <Stack
        sx={(theme) => ({
          direction: "column",
          justifyContent: "center",
          [theme.breakpoints.down("xl")]: { alignItems: "center" },
          [theme.breakpoints.up("xl")]: {
            flexDirection: "row",
          },
        })}
        spacing={1}
      >
        <HalfWidthLabel
          label="Motortyp"
          labelPlacement="top"
          control={
            <Select
              fullWidth
              value={data.propulsion_engine_type ?? "HSD"}
              onChange={(e) =>
                updateData("propulsion_engine_type", e.target.value)
              }
            >
              {ENGINE_TYPES.map((type) => (
                <MenuItem key={type.key} value={type.key}>
                  {type.short}
                </MenuItem>
              ))}
            </Select>
          }
        />
        <HalfWidthLabel
          label="Bränsletyp"
          labelPlacement="top"
          control={
            <Select
              fullWidth
              value={data.propulsion_engine_fuel_type ?? "HFO"}
              onChange={(e) =>
                updateData("propulsion_engine_fuel_type", e.target.value)
              }
            >
              {ENGINE_FUEL_TYPES.map((type) => (
                <MenuItem key={type.key} value={type.key}>
                  {type.short}
                </MenuItem>
              ))}
            </Select>
          }
        />
      </Stack>
      <Stack
        sx={(theme) => ({
          direction: "column",
          justifyContent: "center",
          [theme.breakpoints.down("xl")]: { alignItems: "center" },
          [theme.breakpoints.up("xl")]: {
            flexDirection: "row",
          },
        })}
        spacing={1}
      >
        <HalfWidthLabel
          label="Motor tillverkad"
          labelPlacement="top"
          control={
            <Select
              fullWidth
              value={data.propulsion_engine_age ?? "1984-2000"}
              onChange={(e) =>
                updateData("propulsion_engine_age", e.target.value)
              }
            >
              {ENGINE_AGE.map((type) => (
                <MenuItem key={type.key} value={type.key}>
                  {type.short}
                </MenuItem>
              ))}
            </Select>
          }
        />
        <HalfWidthLabel
          label="Motorkraft (kW)"
          labelPlacement="top"
          control={
            <TextField
              value={data.propulsion_engine_power ?? ""}
              inputMode="numeric"
              variant="outlined"
              onChange={(e) =>
                updateData(
                  "propulsion_engine_power",
                  Math.min(Number.parseFloat(e.target.value), 5000)
                )
              }
            />
          }
        />
      </Stack>
      <Stack
        sx={(theme) => ({
          direction: "column",
          justifyContent: "center",
          [theme.breakpoints.down("xl")]: { alignItems: "center" },
          [theme.breakpoints.up("xl")]: {
            flexDirection: "row",
          },
        })}
        spacing={1}
      >
        <HalfWidthLabel
          label="Skeppstyp"
          labelPlacement="top"
          control={
            <Select
              fullWidth
              value={data.type ?? "bulk_carrier"}
              onChange={(e) => updateData("type", e.target.value)}
            >
              {VESSEL_TYPE.map((category) => [
                <ListSubheader key={category.label}>
                  {category.label}
                </ListSubheader>,
                ...category.types.map((type) => (
                  <MenuItem key={type.key} value={type.key}>
                    {type.short}
                  </MenuItem>
                )),
              ])}
            </Select>
          }
        />
        <HalfWidthLabel
          label="Storlek"
          labelPlacement="top"
          control={
            <TextField
              value={data.size ?? ""}
              inputMode="numeric"
              variant="outlined"
              onChange={(e) =>
                updateData(
                  "size",
                  Math.min(Number.parseFloat(e.target.value), 500000)
                )
              }
            />
          }
        />
      </Stack>
    </Stack>
  );
};

const HalfWidthLabel = styled(FormControlLabel)(({ theme }) => ({
  width: "100%",
  flexGrow: 1,
  [theme.breakpoints.up("xl")]: {
    width: "50%",
  },
}));

export default Vessel;

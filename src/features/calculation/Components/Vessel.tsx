import React from "react";
// import {
//   Checkbox,
//   FormControlLabel,
//   ListSubheader,
//   MenuItem,
//   Select,
//   Slider,
//   Stack,
//   TextField,
// } from "@mui/material";
import {
  ENGINE_AGE,
  ENGINE_FUEL_TYPES,
  ENGINE_TYPES,
  VESSEL_TYPE,
} from "../model/vesselInformation";
import { CalculationVessel } from "../types/calculationTypes";
import { Flex, Grid } from "../../../common/containers";
import Label from "../../../common/input/Label";
import { useTranslation } from "react-i18next";
import { Checkbox, Input, Select } from "../../../common/input";
import styled from "styled-components/macro";
import { Header } from "../../../common/text";

interface Props {
  data: Partial<CalculationVessel>;
  enabled: boolean;
  updateData: (key: keyof CalculationVessel, value: any) => void;
}

const Vessel: React.FC<Props> = ({ data, updateData, enabled }) => {
  const { t } = useTranslation();
  return (
    <Container columnsTemplate="1fr 1fr" gap="10px">
      <FullWidth>
        <Header type="h2">{t("calculationInput.vessel.header")}</Header>
      </FullWidth>
      <HalfWidthLabel label={t("calculationInput.vessel.type")}>
        <Select
          items={VESSEL_TYPE.flatMap((category) =>
            category.types.flatMap((type) => ({
              name: type.short,
              key: type.key,
            }))
          )}
          selectedItem={data.type ?? null}
          onChange={(value) => updateData("type", value)}
        />
      </HalfWidthLabel>
      <HalfWidthLabel label={t("calculationInput.vessel.size")}>
        <Input type="select"></Input>
      </HalfWidthLabel>
      <HalfWidthLabel label={t("calculationInput.vessel.length")}>
        <Input
          value={data.length ?? ""}
          onChange={(e) => updateData("length", e.target.value)}
          type="number"
        ></Input>
      </HalfWidthLabel>
      <HalfWidthLabel label={t("calculationInput.vessel.beam")}>
        <Input
          value={data.beam ?? ""}
          onChange={(e) => updateData("beam", e.target.value)}
          type="number"
        ></Input>
      </HalfWidthLabel>
      <HalfWidthLabel label={t("calculationInput.vessel.speed")}>
        <Input
          value={data.design_speed ?? ""}
          onChange={(e) => updateData("design_speed", e.target.value)}
          type="number"
        ></Input>
      </HalfWidthLabel>
      <HalfWidthLabel label={t("calculationInput.vessel.draft")}>
        <Input type="number"></Input>
      </HalfWidthLabel>
      <FullWidth>
        <Checkbox
          id="vessel-double-sided"
          label={t("calculationInput.vessel.doubleSided")}
          checked={data.double_ended ?? false}
          onCheckedChange={(checked) => updateData("double_ended", checked)}
        />
      </FullWidth>
      <FullWidth>
        <Header type="h2">{t("calculationInput.propulsion.header")}</Header>
      </FullWidth>
      <HalfWidthLabel label={t("calculationInput.propulsion.type")}>
        <Input type="select"></Input>
      </HalfWidthLabel>
      <HalfWidthLabel label={t("calculationInput.propulsion.count")}>
        <Input type="select"></Input>
      </HalfWidthLabel>
      <HalfWidthLabel label={t("calculationInput.propulsion.power")}>
        <Input
          value={data.propulsion_engine_power ?? ""}
          onChange={(e) =>
            updateData("propulsion_engine_power", e.target.value)
          }
          type="number"
        ></Input>
      </HalfWidthLabel>
      <HalfWidthLabel label={t("calculationInput.propulsion.age")}>
        <Input type="select"></Input>
      </HalfWidthLabel>
      <HalfWidthLabel label={t("calculationInput.propulsion.fuelType")}>
        <Input type="select"></Input>
      </HalfWidthLabel>
    </Container>
  );
};

const HalfWidthLabel = styled(Label)`
  grid-column-start: span 1;
`;

const FullWidth = styled.div`
  grid-column-start: span 2;
`;

//   <FormControlLabel
//     label="Längd"
//     labelPlacement="top"
//     control={
//       <Slider
//         value={data.length ?? 0}
//         size="small"
//         step={0.5}
//         min={0}
//         max={200}
//         onChange={(_, value) => updateData("length", value)}
//         valueLabelDisplay="auto"
//         marks={[
//           {
//             value: 0,
//             label: "0m",
//           },
//           {
//             value: 50,
//             label: "50m",
//           },
//           {
//             value: 100,
//             label: "100m",
//           },
//           {
//             value: 150,
//             label: "150m",
//           },
//           {
//             value: 200,
//             label: "200m",
//           },
//         ]}
//       />
//     }
//   />
//   <FormControlLabel
//     label="Bredd"
//     labelPlacement="top"
//     control={
//       <Slider
//         value={data.beam ?? 0}
//         size="small"
//         step={0.1}
//         min={0}
//         max={20}
//         onChange={(_, value) => updateData("beam", value)}
//         valueLabelDisplay="auto"
//         marks={[
//           { value: 0, label: "0m" },
//           {
//             value: 5,
//             label: "5m",
//           },
//           {
//             value: 10,
//             label: "10m",
//           },
//           {
//             value: 15,
//             label: "15m",
//           },
//           {
//             value: 20,
//             label: "20m",
//           },
//         ]}
//       />
//     }
//   />
//   <FormControlLabel
//     label="Hastighet"
//     labelPlacement="top"
//     control={
//       <Slider
//         value={data.design_speed ?? 0}
//         size="small"
//         step={0.5}
//         min={0}
//         max={50}
//         onChange={(_, value) => updateData("design_speed", value)}
//         valueLabelDisplay="auto"
//         marks={[
//           {
//             value: 0,
//             label: "0kn",
//           },
//           {
//             value: 12.5,
//             label: "12.5kn",
//           },
//           {
//             value: 25,
//             label: "25kn",
//           },
//           {
//             value: 37.5,
//             label: "37.5kn",
//           },
//           {
//             value: 50,
//             label: "50kn",
//           },
//         ]}
//       />
//     }
//   />
//   <FormControlLabel
//     value={data.design_draft ?? 0}
//     label="Djupgående"
//     labelPlacement="top"
//     control={
//       <Slider
//         value={data.design_draft ?? 0}
//         size="small"
//         step={0.1}
//         min={0}
//         max={25}
//         onChange={(_, value) => updateData("design_draft", value)}
//         valueLabelDisplay="auto"
//         marks={[
//           {
//             value: 0,
//             label: "0m",
//           },
//           {
//             value: 6.25,
//             label: "6.25m",
//           },
//           {
//             value: 12.5,
//             label: "12.25m",
//           },
//           {
//             value: 18.5,
//             label: "18.5m",
//           },
//           {
//             value: 25,
//             label: "25m",
//           },
//         ]}
//       />
//     }
//   />
//   <Stack
//     sx={(theme) => ({
//       direction: "column",
//       justifyContent: "center",
//       [theme.breakpoints.down("xl")]: { alignItems: "center" },
//       [theme.breakpoints.up("xl")]: {
//         flexDirection: "row",
//       },
//     })}
//     spacing={1}
//   >
//     <HalfWidthLabel
//       label="Dubbelsidad"
//       labelPlacement="top"
//       control={
//         <Checkbox
//           size="small"
//           checked={data.double_ended ?? false}
//           onChange={(_, checked) => updateData("double_ended", checked)}
//         />
//       }
//     />
//     <HalfWidthLabel
//       label="Antal motorer"
//       labelPlacement="top"
//       control={
//         <Select
//           size="small"
//           fullWidth
//           value={data.number_of_propulsion_engines ?? 1}
//           onChange={(e) =>
//             updateData("number_of_propulsion_engines", e.target.value)
//           }
//         >
//           <MenuItem value={1}>1</MenuItem>
//           <MenuItem value={2}>2</MenuItem>
//         </Select>
//       }
//     />
//   </Stack>

//   <Stack
//     sx={(theme) => ({
//       direction: "column",
//       justifyContent: "center",
//       [theme.breakpoints.down("xl")]: { alignItems: "center" },
//       [theme.breakpoints.up("xl")]: {
//         flexDirection: "row",
//       },
//     })}
//     spacing={1}
//   >
//     <HalfWidthLabel
//       label="Motortyp"
//       labelPlacement="top"
//       control={
//         <Select
//           size="small"
//           fullWidth
//           value={data.propulsion_engine_type ?? "HSD"}
//           onChange={(e) =>
//             updateData("propulsion_engine_type", e.target.value)
//           }
//         >
//           {ENGINE_TYPES.map((type) => (
//             <MenuItem key={type.key} value={type.key}>
//               {type.short}
//             </MenuItem>
//           ))}
//         </Select>
//       }
//     />
//     <HalfWidthLabel
//       label="Bränsletyp"
//       labelPlacement="top"
//       control={
//         <Select
//           size="small"
//           fullWidth
//           value={data.propulsion_engine_fuel_type ?? "HFO"}
//           onChange={(e) =>
//             updateData("propulsion_engine_fuel_type", e.target.value)
//           }
//         >
//           {ENGINE_FUEL_TYPES.map((type) => (
//             <MenuItem key={type.key} value={type.key}>
//               {type.short}
//             </MenuItem>
//           ))}
//         </Select>
//       }
//     />
//   </Stack>
//   <Stack
//     sx={(theme) => ({
//       direction: "column",
//       justifyContent: "center",
//       [theme.breakpoints.down("xl")]: { alignItems: "center" },
//       [theme.breakpoints.up("xl")]: {
//         flexDirection: "row",
//       },
//     })}
//     spacing={1}
//   >
//     <HalfWidthLabel
//       label="Motor tillverkad"
//       labelPlacement="top"
//       control={
//         <Select
//           size="small"
//           fullWidth
//           value={data.propulsion_engine_age ?? "1984-2000"}
//           onChange={(e) =>
//             updateData("propulsion_engine_age", e.target.value)
//           }
//         >
//           {ENGINE_AGE.map((type) => (
//             <MenuItem key={type.key} value={type.key}>
//               {type.short}
//             </MenuItem>
//           ))}
//         </Select>
//       }
//     />
//     <HalfWidthLabel
//       label="Motorkraft (kW)"
//       labelPlacement="top"
//       control={
//         <TextField
//           size="small"
//           value={data.propulsion_engine_power ?? ""}
//           inputMode="numeric"
//           variant="outlined"
//           InputProps={{
//             inputProps: {
//               type: "number",
//               min: 0,
//               max: 5000,
//             },
//           }}
//           onChange={(e) =>
//             updateData(
//               "propulsion_engine_power",
//               Math.min(Number.parseFloat(e.target.value), 5000)
//             )
//           }
//         />
//       }
//     />
//   </Stack>
//   <Stack
//     sx={(theme) => ({
//       direction: "column",
//       justifyContent: "center",
//       [theme.breakpoints.down("xl")]: { alignItems: "center" },
//       [theme.breakpoints.up("xl")]: {
//         flexDirection: "row",
//       },
//     })}
//     spacing={1}
//   >
//     <HalfWidthLabel
//       label="Skeppstyp"
//       labelPlacement="top"
//       control={
//         <Select
//           size="small"
//           fullWidth
//           value={data.type ?? "bulk_carrier"}
//           onChange={(e) => updateData("type", e.target.value)}
//         >
//           {VESSEL_TYPE.map((category) => [
//             <ListSubheader key={category.label}>
//               {category.label}
//             </ListSubheader>,
//             ...category.types.map((type) => (
//               <MenuItem key={type.key} value={type.key}>
//                 {type.short}
//               </MenuItem>
//             )),
//           ])}
//         </Select>
//       }
//     />
//     <HalfWidthLabel
//       label="Storlek"
//       labelPlacement="top"
//       control={
//         <TextField
//           size="small"
//           value={data.size ?? ""}
//           inputMode="numeric"
//           variant="outlined"
//           InputProps={{
//             inputProps: {
//               type: "number",
//               min: 0,
//               max: 500000,
//             },
//           }}
//           onChange={(e) =>
//             updateData(
//               "size",
//               Math.min(Number.parseFloat(e.target.value), 500000)
//             )
//           }
//         />
//       }
//     />
//   </Stack>
// </Container>

// const HalfWidthLabel = styled(FormControlLabel)(({ theme }) => ({
//   width: "100%",
//   flexGrow: 1,
//   [theme.breakpoints.up("xl")]: {
//     width: "50%",
//   },
// }));

const Container = styled(Grid)``;

export default Vessel;

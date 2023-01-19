import { Checkbox, FormControlLabel } from "@mui/material";

export default function Filter({}) {
  return (
    <div>
      <FormControlLabel control={<Checkbox defaultChecked />} label="El" />
      <FormControlLabel
        control={<Checkbox defaultChecked />}
        label="Vätgas flytande"
      />
      <FormControlLabel
        control={<Checkbox defaultChecked />}
        label="Vätgas trycksatt"
      />
    </div>
  );
}

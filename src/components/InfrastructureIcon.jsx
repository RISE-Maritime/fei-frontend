import {
  EvStation as IconElectricityCharging,
  Power as IconElectricityLandCurrent,
  Propane as IconPressurizedHydrogen,
  AcUnit as IconLiquidHydrogen,
  BatteryUnknown as IconUnknown,
} from "@mui/icons-material"

export default function InfrastructureIcon({ type, subtype, className }) {
  if (type === "electricity") {
    if (subtype === "charging")
      return <IconElectricityCharging className={className} />
    if (subtype === "land current")
      return <IconElectricityLandCurrent className={className} />
  }

  if (subtype === "liquid") return <IconLiquidHydrogen className={className} />
  if (subtype === "compressed")
    return <IconPressurizedHydrogen className={className} />

  return <IconUnknown />
}

import {
  EvStation as IconElectricityCharging,
  Power as IconElectricityLandCurrent,
  Propane as IconPressurizedHydrogen,
  AcUnit as IconLiquidHydrogen,
  BatteryUnknown as IconUnknown,
} from "@mui/icons-material"

export default function InfrastructureIcon({
  type,
  subtype,
  className,
  color,
}) {
  if (type === "electricity") {
    if (subtype === "charging")
      return <IconElectricityCharging className={className} color={color} />
    if (subtype === "land current")
      return <IconElectricityLandCurrent className={className} color={color} />
  }

  if (subtype === "liquid")
    return <IconLiquidHydrogen className={className} color={color} />
  if (subtype === "compressed")
    return <IconPressurizedHydrogen className={className} color={color} />

  return <IconUnknown />
}

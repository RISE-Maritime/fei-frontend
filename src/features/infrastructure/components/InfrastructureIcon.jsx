import {
  faChargingStation as electricityCharging,
  faPlug as electricityLandCurrent,
  faAtom as pressurizedHydrogen,
  faDroplet as liquidHydrogen,
  faShip as vessel,
  faBell as iconUnknown,
} from "@fortawesome/free-solid-svg-icons";
import styled from "styled-components/macro";
import { Icon } from "../../../common/components";

export default function InfrastructureIcon({ type, subtype, selected }) {
  if (type === "electricity") {
    if (subtype === "charging")
      return (
        <StyledIcon
          selected={selected}
          icon={electricityCharging}
          color="white"
        />
      );
    if (subtype === "land current")
      return (
        <StyledIcon
          selected={selected}
          icon={electricityLandCurrent}
          color="white"
        />
      );
  }

  if (subtype === "liquid")
    return (
      <StyledIcon selected={selected} icon={liquidHydrogen} color="white" />
    );

  if (subtype === "compressed")
    return (
      <StyledIcon
        selected={selected}
        icon={pressurizedHydrogen}
        color="white"
      />
    );

  if (subtype === "vessel")
    return <StyledIcon selected={selected} icon={vessel} color="white" />;

  return <StyledIcon selected={selected} icon={iconUnknown} />;
}

const StyledIcon = styled(Icon)`
  position: absolute;
  right: 0;
  left: 0;
  bottom: 0;
  top: 0;
  margin: auto;
  padding-bottom: 5px;
  height: ${({ selected, theme }) =>
    selected ? theme.spacing.default : theme.spacing.sm};
  color: #fff;
`;

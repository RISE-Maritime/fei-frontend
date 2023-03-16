import {
  faCheckCircle as electricityCharging,
  faAddressBook as electricityLandCurrent,
  faAddressCard as pressurizedHydrogen,
  faAngry as liquidHydrogen,
  faBell as iconUnknown,
} from "@fortawesome/free-solid-svg-icons";
import styled from "styled-components/macro";
import { Icon } from "../../../common/components";

export default function InfrastructureIcon({ type, subtype, selected }) {
  if (type === "electricity") {
    if (subtype === "charging")
      return (
        <TestIcon
          selected={selected}
          icon={electricityCharging}
          color="white"
        />
      );
    if (subtype === "land current")
      return (
        <TestIcon
          selected={selected}
          icon={electricityLandCurrent}
          color="white"
        />
      );
  }

  if (subtype === "liquid")
    return <TestIcon selected={selected} icon={liquidHydrogen} color="white" />;

  if (subtype === "compressed")
    return (
      <TestIcon selected={selected} icon={pressurizedHydrogen} color="white" />
    );

  return <TestIcon selected={selected} icon={iconUnknown} />;
}

const TestIcon = styled(Icon)`
  position: absolute;
  right: 0;
  left: 0;
  bottom: 0;
  top: 0;
  margin: auto;
  padding-bottom: 5px;
  height: ${({ selected, theme }) =>
    selected ? theme.spacing.lg : theme.spacing.default};
  color: #fff;
`;

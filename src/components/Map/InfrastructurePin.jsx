import { styled } from "@mui/material";
import InfrastructureIcon from "../../features/infrastructure/components/InfrastructureIcon";
import Pin from "./Pin";

const large = "45px";
const small = "40px";

const Container = styled("div")`
  width: ${({ selected }) => (selected ? large : small)};
  height: ${({ selected }) => (selected ? large : small)};
`;

const StyledPin = styled(Pin)`
  position: absolute;
  width: ${({ selected }) => (selected ? large : small)};
  height: ${({ selected }) => (selected ? large : small)};
  left: 0;
  right: 0;
  bottom: 0;
  margin: auto auto 0 auto;
  fill: ${({ operational, theme }) =>
    operational ? theme.palette.success.light : theme.palette.primary.dark};
  filter: drop-shadow(
    0px 0px ${({ selected }) => (selected ? "6px" : 0)} rgba(0, 0, 0, 0.9)
  );
`;

const StyledIcon = styled(InfrastructureIcon)`
  position: absolute;
  right: 0;
  left: 0;
  bottom: 0;
  top: 0;
  margin: auto;
  padding-bottom: 5px;
  height: 40px;
  color: ${({ theme }) => theme.palette.secondary.light};
`;

export default function InfrastructurePin({ infrastructure, selected }) {
  return (
    <Container selected={selected}>
      <StyledPin
        selected={selected}
        operational={infrastructure?.operational}
      />
      <StyledIcon selected={selected} {...infrastructure} />
    </Container>
  );
}

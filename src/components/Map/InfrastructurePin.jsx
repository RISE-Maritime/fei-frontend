import { styled } from "@mui/material";
import InfrastructureIcon from "../../features/infrastructure/components/InfrastructureIcon";
import Pin from "./Pin";
import theme from "../../theme";

const small = theme.spacing.lg;
const large = theme.spacing.xl;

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
    operational ? "#828282" : "#019CA6"};
  filter: drop-shadow(
    0 0 ${({ selected }) => (selected ? "0.25rem" : 0)} rgba(0, 0, 0, 0.4)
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
  height: ${({ selected }) => (selected ? theme.spacing.lg : theme.spacing.default)};
  color: #fff;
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

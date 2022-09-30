import { styled } from "@mui/material"
import InfrastructureIcon from "../InfrastructureIcon"
import Pin from "./Pin"

const Container = styled("div")`
  position: relative;
  width: 50px;
  height: 50px;
`

const StyledPin = styled(Pin)`
  position: absolute;
  right: 0;
  bottom: 0;
  left: 0;
  width: 50px;
  height: 50px;
  fill: ${({ operational }) => (operational ? "green" : "#c4c4c4")};
  stroke: ${({ selected }) => (selected ? "black" : "none")};
`

const StyledIcon = styled(InfrastructureIcon)`
  position: absolute;
  right: 0;
  left: 0;
  top: 10px;
  width: 50px;
  color: white;
`

export default function InfrastructurePin({ infrastructure, selected }) {
  return (
    <Container>
      <StyledPin
        selected={selected}
        operational={infrastructure?.operational}
      />
      <StyledIcon {...infrastructure} />
    </Container>
  )
}

import { IconButton, Paper, styled, Typography } from "@mui/material"
import { useMatch, useNavigate } from "react-router-dom"
import { useRecoilValue } from "recoil"
import { infrastructureState } from "../recoil/atoms"
import CloseRoundedIcon from "@mui/icons-material/CloseRounded"

const CloseButtonWrapper = styled(IconButton)`
  position: absolute;
  top: 1rem;
  right: 1rem;
`

const Container = styled(Paper)`
  position: relative;
  padding: 1em;
`

export default function InfrastructureInsight({ infrastructureId }) {
  const navigate = useNavigate()

  const infrastructure = useRecoilValue(infrastructureState)

  const installation = infrastructure[infrastructureId]

  return (
    <Container>
      <CloseButtonWrapper onClick={() => navigate("/")}>
        <CloseRoundedIcon fontSize="medium" />
      </CloseButtonWrapper>
      <Typography variant="h6" gutterBottom>
        {installation?.name}
      </Typography>
    </Container>
  )
}

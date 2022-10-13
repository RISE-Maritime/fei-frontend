import {
  Divider,
  Grid,
  IconButton,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Paper,
  styled,
  Typography,
} from "@mui/material"
import { Call, Public, Email } from "@mui/icons-material"
import { useMatch, useNavigate } from "react-router-dom"
import { useRecoilValue } from "recoil"
import { infrastructureState } from "../recoil/atoms"
import CloseRoundedIcon from "@mui/icons-material/CloseRounded"
import InfrastructureIcon from "./InfrastructureIcon"
import { getTypeName } from "../util/translations"

const CloseButtonWrapper = styled(IconButton)`
  position: absolute;
  top: 0.5rem;
  right: 0.5rem;
  z-index: 20;
`

const Container = styled(Paper)`
  position: relative;
`

const InfoRow = styled(Grid)`
  align-items: center;
`

export default function InfrastructureInsight({ infrastructureId }) {
  const navigate = useNavigate()

  const infrastructure = useRecoilValue(infrastructureState)

  const installation = infrastructure[infrastructureId]

  if (!installation) {
    return null
  }

  return (
    <Container>
      <CloseButtonWrapper onClick={() => navigate("/")}>
        <CloseRoundedIcon fontSize="medium" />
      </CloseButtonWrapper>
      <List>
        <ListItem>
          <ListItemIcon>
            <InfrastructureIcon {...installation} />
          </ListItemIcon>
          <ListItemText
            primaryTypographyProps={{ variant: "h6" }}
            primary={installation.name}
            secondary={getTypeName(installation)}
          />
        </ListItem>
        <Divider />
        <ListItem>
          <ListItemText primary={installation.capacity} secondary="Kapacitet" />
        </ListItem>
        <ListItem>
          <ListItemText
            primary={installation.operational_from_year}
            secondary="Operativ från"
          />
        </ListItem>
        {installation.telephone && (
          <ListItem>
            <ListItemIcon>
              <Call />
            </ListItemIcon>
            <ListItemText
              secondary={
                <a href={`tel:${installation.telephone}`}>
                  {installation.telephone}
                </a>
              }
            />
          </ListItem>
        )}
        {installation.email && (
          <ListItem>
            <ListItemIcon>
              <Email />
            </ListItemIcon>
            <ListItemText
              secondary={
                <a href={`mailto:${installation.email}`}>
                  {installation.email}
                </a>
              }
            />
          </ListItem>
        )}
        {installation.website && (
          <ListItem>
            <ListItemIcon>
              <Public />
            </ListItemIcon>
            <ListItemText
              secondary={
                <a href={installation.website}>{installation.website}</a>
              }
            />
          </ListItem>
        )}
      </List>
    </Container>
  )
}

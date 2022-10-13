import { Call, Email, Public } from "@mui/icons-material"
import CloseRoundedIcon from "@mui/icons-material/CloseRounded"
import {
  Divider,
  IconButton,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Paper,
  styled,
} from "@mui/material"
import { useNavigate } from "react-router-dom"
import { useRecoilValue } from "recoil"
import { infrastructureState } from "../recoil/atoms"
import { getTypeName } from "../util/translations"
import InfrastructureIcon from "./InfrastructureIcon"

const CloseButtonWrapper = styled(IconButton)`
  position: absolute;
  top: 6px;
  right: 6px;
  z-index: 20;
`

const Container = styled(Paper)`
  position: relative;
  display: inline-block;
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
        <ListItem secondaryAction={<></>}>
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

import styled from "styled-components"
import { IconButton } from "../../common/buttons"
import { faClose } from "@fortawesome/free-solid-svg-icons"
import { useTranslation } from "react-i18next"
import { useContext } from "react"
import { LocationSelectionContext } from "./contexts/LocationSelectionHandler"

const MapLocationSelection = () => {
  const { t } = useTranslation()
  const { cancelSelection } = useContext(LocationSelectionContext)

  return (
    <Container>
      <IconButton icon={faClose} variant="cancel" onClick={cancelSelection}>
        {t("actions.cancel")}
      </IconButton>
    </Container>
  )
}

const Container = styled.div`
  background-color: transparent;
  position: absolute;
  bottom: 20px;
  right: 50%;
  left: 50%;
`

export default MapLocationSelection

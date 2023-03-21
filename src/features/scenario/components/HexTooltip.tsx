import styled from "styled-components"
import { latLngToCell } from "h3-js"
import useScenarioData, { Entry } from "../hooks/useScenarioData"
import useActiveFunctions from "../../../components/Sidemenu/useActiveFunctions"
import { useTranslation } from "react-i18next"

type Props = {
  lat: number | undefined
  lon: number | undefined
  x: number | undefined
  y: number | undefined
  setSelectedHex: (entry: Entry) => void
}

export default function HexTooltip({ lat, lon, x, y, setSelectedHex }: Props) {
  const { data } = useScenarioData()
  const { isIndexActive } = useActiveFunctions()
  const { t } = useTranslation()

  if (!isIndexActive(1)) return null

  if (!lat || !lon || !x || !y) return null

  const cell = latLngToCell(lat, lon, 5)
  const entry = data.find(e => e.hexIds.includes(cell))

  if (!entry) return null

  setSelectedHex(entry)

  const attrs = Object.keys(entry).filter(k => k !== "hexIds")

  return (
    <Popup style={{ left: x + 20, top: y + 20 }}>
      {attrs.map(attr => (
        <Row key={attr}>
          <Text key={attr}>{t(`scenario.options.${attr}` as any)}:</Text>
          <Text>
            <b>{Math.round((entry[attr] as number) / 1000)}k</b>
          </Text>
        </Row>
      ))}
    </Popup>
  )
}

const Popup = styled.div`
  position: absolute;
  padding: 0.5em 1em;
  background-color: ${({ theme }) => theme.colors.greyDark};
  color: ${({ theme }) => theme.colors.white}
  z-index: 10;
  pointer-events: none
`

const Row = styled.div`
  display: flex;
  justify-content: space-between;
`

const Text = styled.p`
  color: white;
  padding: 0;
  margin: 0;
`

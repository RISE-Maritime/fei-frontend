import styled from "styled-components"
import { latLngToCell } from "h3-js"
import useScenarioData from "../hooks/useScenarioData"

type Props = {
  lat: number
  lon: number
  x: number
  y: number
}

export default function HexTooltip({ lat, lon, x, y }: Props) {
  const { data } = useScenarioData()

  const cell = latLngToCell(lat, lon, 5)
  const entry = data.find(e => e.hexIds.includes(cell))

  if (!entry) return null

  const attrs = Object.keys(entry).filter(k => k !== "hexIds")

  return (
    <Popup style={{ left: x, top: y }}>
      {attrs.map(attr => (
        <Text key={attr}>
          <b>{attr}: </b>
          {Math.round((entry[attr] as number) / 1000)}k
        </Text>
      ))}
    </Popup>
  )
}

const Popup = styled.div`
  position: absolute;
  padding: 0 1em;
  background-color: ${({ theme }) => theme.colors.greyDark};
  color: ${({ theme }) => theme.colors.white}
  z-index: 10;
  pointer-events: none
`

const Text = styled.p`
  color: white;
`

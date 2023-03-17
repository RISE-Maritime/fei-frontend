import styled from "styled-components"
import useScenarioData from "../hooks/useScenarioData"
import { RadioGroup } from "../../../common/input"
import useSelectScenario from "../hooks/useSelectScenario"

export default function Scenario({}) {
  const { data, isLoading } = useScenarioData()
  const { getSelectedScenario, selectScenario } = useSelectScenario()

  const accValue =
    data.reduce(
      (acc, entry) => acc + (entry[getSelectedScenario()] as number),
      0
    ) || 0
  return (
    <Container>
      <RadioGroup
        value={getSelectedScenario() || undefined}
        onValueChange={selectScenario}
        items={[
          { key: "accSpeed", label: "Ackumulerad fart" },
          { key: "emissions", label: "Utsläpp" },
        ]}
      />
      {isLoading && <p>Laddar...</p>}
      {!isLoading && (
        <p>
          <b>Totalt: </b>
          {accValue}
        </p>
      )}
    </Container>
  )
}

const Container = styled.section`
  margin: 1em 0;
`

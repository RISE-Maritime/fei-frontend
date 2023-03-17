import styled from "styled-components"
import useScenarioData from "../hooks/useScenarioData"
import { Flex } from "../../../common/containers"
import { RadioGroup } from "../../../common/input"
import useSelectScenario from "../hooks/useSelectScenario"

export default function Scenario({}) {
  const { data, isLoading } = useScenarioData()

  const { getSelectedScenario, selectScenario } = useSelectScenario()

  /*const accValue = data.reduce((acc, entry) => {

  }, 0)*/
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
      {!isLoading && <p></p>}
    </Container>
  )
}

const Container = styled.section`
  margin: 1em 0;
`

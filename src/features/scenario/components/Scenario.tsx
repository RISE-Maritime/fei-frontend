import styled from "styled-components"
import useScenarioData from "../hooks/useScenarioData"
import { RadioGroup } from "../../../common/input"
import useSelectScenario from "../hooks/useSelectScenario"
import { useTranslation } from "react-i18next"

export default function Scenario({}) {
  const { data, isLoading, options } = useScenarioData()
  const { t } = useTranslation()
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
        items={options.map(option => ({
          key: option,
          label: t(`scenario.options.${option}` as any) as string,
        }))}
      />
      {isLoading && <p>Laddar...</p>}
      {!isLoading && (
        <p>
          <b>{t("scenario.total")}: </b>
          {accValue}
        </p>
      )}
    </Container>
  )
}

const Container = styled.section`
  margin: 1em 0;
`

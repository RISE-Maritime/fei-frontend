import { useCallback, useEffect } from "react"
import { useSearchParams } from "react-router-dom"
import useActiveFunctions from "../../../components/Sidemenu/useActiveFunctions"

const DEFAULT_SCENARIO = "accSpeed"

export default function useSelectScenario() {
  const [searchParams, setSearchParams] = useSearchParams()
  const { isIndexActive } = useActiveFunctions()
  const isScenarioActive = isIndexActive(1)

  const getSelectedScenario = useCallback(
    () => searchParams.get("scenario") ?? DEFAULT_SCENARIO,
    [searchParams]
  )

  const selectScenario = useCallback(
    (scenario: string) => {
      setSearchParams(prev => {
        prev.delete("scenario")
        return [...prev.entries(), ["scenario", scenario]]
      })
    },
    [setSearchParams]
  )

  useEffect(() => {
    if (isScenarioActive && getSelectedScenario() == null) {
      selectScenario(DEFAULT_SCENARIO)
    }
  }, [isScenarioActive, selectScenario, getSelectedScenario])

  return { getSelectedScenario, selectScenario }
}

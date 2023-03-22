import { useEffect, useState } from "react"
import dummy from "./dummy.json"

export type Entry = {
  accSpeed: number
  emissions: number
  hexIds: string[]
  [key: string]: number | string[]
}

export default function useScenarioData() {
  const [{ data, isLoading }, setState] = useState<{
    data: Entry[]
    isLoading: boolean
  }>({ data: [], isLoading: true })

  useEffect(() => {
    setTimeout(
      () =>
        setState({
          data: dummy.map(e => ({ ...e, emissions: Math.random() * 10000 })),
          isLoading: false,
        }),
      1
    )
  }, [])

  const scenarios = Object.keys(data[0] || {}).filter(k => k !== "hexIds")

  return { data, isLoading, scenarios }
}

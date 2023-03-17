import { useEffect, useState } from "react"
import dummy from "./dummy.json"

export type Entry = {
  accSpeed: number
  hexIds: string[]
  [key: string]: number | string[]
}

export default function useScenarioData() {
  const [{ data, isLoading }, setState] = useState<{
    data: Entry[]
    isLoading: boolean
  }>({ data: [], isLoading: true })

  useEffect(() => {
    setTimeout(() => setState({ data: dummy, isLoading: false }), 2000)
  }, [])

  return { data, isLoading }
}

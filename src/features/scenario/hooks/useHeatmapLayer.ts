import { H3ClusterLayer } from "@deck.gl/geo-layers/typed"
import { MapboxLayer } from "@deck.gl/mapbox/typed"
import hexRgb from "hex-rgb"
import useScenarioData, { Entry } from "./useScenarioData"
import useSelectScenario from "./useSelectScenario"
import { useMemo, useRef } from "react"

const MAX_ALPHA = 200

export default function useHeatmapLayer() {
  const { data } = useScenarioData()
  const { getSelectedScenario } = useSelectScenario()
  const selectedScenario = getSelectedScenario()

  return useMemo(() => {
    const getFillColor = (d: any) => {
      const maxValue =
        Math.max(...data.map(entry => entry[selectedScenario] as number)) || 1

      // Type seems to be wrong
      const value = d.__source.object[selectedScenario] || 0
      const fraction = value / maxValue
      const alpha = MAX_ALPHA - MAX_ALPHA * Math.pow(fraction - 1, 2)

      return hexRgb("#482d55", { format: "array", alpha })
    }

    return new MapboxLayer<
      H3ClusterLayer<Entry, { type: typeof H3ClusterLayer }>
    >({
      id: `scenario`,
      data: data as Entry[],
      pickable: true,
      stroked: true,
      filled: true,
      extruded: false,
      getHexagons: d => d.hexIds,
      getFillColor,
      getLineColor: d => [255, 255, 255, 150],
      lineWidthMinPixels: 1,
      type: H3ClusterLayer,
    })
  }, [data, selectedScenario])
}

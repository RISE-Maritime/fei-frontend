import { H3ClusterLayer } from "@deck.gl/geo-layers/typed"
import { MapboxLayer } from "@deck.gl/mapbox/typed"
import hexRgb from "hex-rgb"
import useScenarioData, { Entry } from "./useScenarioData"
import useSelectScenario from "./useSelectScenario"
import { useEffect, useMemo, useRef } from "react"
import { Color, Accessor } from "@deck.gl/core/typed"

const MAX_ALPHA = 200

type Props = {
  selectedEntry: Entry | null
}

export const useHeatmapLayer = (props?: Props) => {
  const { selectedEntry } = props || {}
  const { data } = useScenarioData()
  const { getSelectedScenario } = useSelectScenario()
  const selectedScenario = getSelectedScenario()

  const getFillColor = useMemo<Accessor<Entry, Color>>(
    () => (d: any) => {
      const maxValue =
        Math.max(...data.map(entry => entry[selectedScenario] as number)) || 1

      // Type seems to be wrong
      const value = d.__source.object[selectedScenario] || 0
      const fraction = value / maxValue
      const alpha = MAX_ALPHA - MAX_ALPHA * Math.pow(fraction - 1, 2)

      return hexRgb("#482d55", { format: "array", alpha })
    },
    [data, selectedScenario]
  )

  const getLineWidth = useMemo<Accessor<Entry, number>>(
    () => (d: any) => {
      if (selectedEntry?.hexIds === d.__source.object.hexIds) {
        return 6
      }

      return 1
    },
    [selectedEntry]
  )

  const mapRef = useRef(
    new MapboxLayer<H3ClusterLayer<Entry, { type: typeof H3ClusterLayer }>>({
      id: `scenario`,
      data,
      pickable: true,
      stroked: true,
      filled: true,
      extruded: false,
      getHexagons: d => d.hexIds,
      getLineColor: d => [255, 255, 255, 255],
      getLineWidth: d => 10000,
      lineWidthUnits: "pixels",
      lineWidthMinPixels: 1,
      type: H3ClusterLayer,
    })
  )

  useEffect(() => {
    mapRef.current.setProps({
      id: "scenario",
      getFillColor,
      getLineWidth,
      data,
      updateTriggers: {
        getFillColor: [data, selectedScenario],
        getLineWidth: [selectedEntry],
      },
    })
  }, [data, getFillColor, selectedEntry, selectedScenario, getLineWidth])

  return mapRef.current
}

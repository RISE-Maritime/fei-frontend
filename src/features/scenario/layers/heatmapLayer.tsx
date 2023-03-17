import { H3ClusterLayer } from "@deck.gl/geo-layers/typed"
import { MapboxLayer } from "@deck.gl/mapbox/typed"
import dummy from "./dummy.json"
import hexRgb from "hex-rgb"
import { Accessor, Color } from "@deck.gl/core/typed"

type Entry = {
  value: number
  hexIds: string[]
}

const MAX_ALPHA = 200

const getFillColor: Accessor<Entry, Color> = (d: any) => {
  const maxValue = Math.max(...dummy.map(entry => entry.value))

  // Type seems to be wrong
  const value = d.__source.object.value
  const fraction = value / maxValue
  const alpha = MAX_ALPHA - MAX_ALPHA * Math.pow(fraction - 1, 2)

  return hexRgb("#482d55", { format: "array", alpha })
}

export default new MapboxLayer<
  H3ClusterLayer<Entry, { type: typeof H3ClusterLayer }>
>({
  id: "scenario",
  data: dummy as Entry[],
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

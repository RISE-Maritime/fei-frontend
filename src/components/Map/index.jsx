import { useMemo } from "react"
import MapGL, { GeolocateControl, Marker } from "react-map-gl"
import { useRecoilState } from "recoil"
import Box from "@mui/material/Box"
import { selectedInfrastructureIndexState } from "../../recoil/atoms"
import DARK from "./dark.json"

// Solution to "Uncaught ReferenceError: y is not defined"
// Sauce: https://bytemeta.vip/repo/maplibre/maplibre-gl-js/issues/1011?page=2
// eslint-disable-next-line import/no-webpack-loader-syntax
import maplibregl from "!maplibre-gl" // ! is important here
import maplibreglWorker from "maplibre-gl/dist/maplibre-gl-csp-worker"
import Pin from "./Pin"

maplibregl.workerClass = maplibreglWorker
/*
// DeckGLOverlay is necessary to use DeckGL with react-map-gl v7
// see: https://deck.gl/docs/api-reference/mapbox/mapbox-overlay
function DeckGLOverlay(props) {
  const overlay = useControl(() => new MapboxOverlay({interleaved:false,...props}));
  overlay.setProps(props);
  return null;
}
*/
export default function Map({ infrastructure }) {
  console.log({ iL: infrastructure?.length })
  const [chosenInfrastructureIndex, setChosenInfrastructureIndex] =
    useRecoilState(selectedInfrastructureIndexState)

  const pins = useMemo(
    () =>
      infrastructure.map((elem, index) => {
        return (
          <Marker
            key={`marker-${index}`}
            longitude={elem.longitude}
            latitude={elem.latitude}
            anchor="bottom"
            onClick={e => {
              setChosenInfrastructureIndex(index)
            }}
          >
            <Pin size={index === chosenInfrastructureIndex ? 30 : 20} />
          </Marker>
        )
      }),
    [infrastructure, setChosenInfrastructureIndex, chosenInfrastructureIndex]
  )

  return (
    <Box
      sx={{ position: "fixed", zIndex: -100, width: "100%", height: "100%" }}
    >
      <MapGL
        mapLib={maplibregl}
        mapStyle={DARK}
        initialViewState={{
          latitude: 57.68477776430862,
          longitude: 11.846957404275882,
          zoom: 10,
          pitch: 0,
        }}
      >
        <GeolocateControl position="top-left" />
        {pins}
      </MapGL>
    </Box>
  )
}

import Box from "@mui/material/Box"
import { useMemo } from "react"
import MapGL, { GeolocateControl, Marker } from "react-map-gl"
import VOYAGER from "./voyager.json"

// Solution to "Uncaught ReferenceError: y is not defined"
// Sauce: https://bytemeta.vip/repo/maplibre/maplibre-gl-js/issues/1011?page=2
// eslint-disable-next-line import/no-webpack-loader-syntax
import maplibregl from "!maplibre-gl" // ! is important here
import { styled } from "@mui/material"
import maplibreglWorker from "maplibre-gl/dist/maplibre-gl-csp-worker"
import { useMatch, useNavigate } from "react-router-dom"
import InfrastructurePin from "./InfrastructurePin"

const Container = styled(Box)`
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
`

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
  const { infrastructureId } = useMatch("/:infrastructureId/")?.params || {}
  const navigate = useNavigate()
  console.log({ infrastructureId })

  const pins = useMemo(
    () =>
      (infrastructure || []).map(installation => {
        return (
          <Marker
            key={installation.id}
            longitude={installation.longitude}
            latitude={installation.latitude}
            anchor="bottom"
            onClick={() => navigate(`/${installation.id}/`)}
          >
            <InfrastructurePin
              infrastructure={installation}
              selected={`${installation.id}` === infrastructureId}
            />
          </Marker>
        )
      }),
    [infrastructure, infrastructureId, navigate]
  )

  return (
    <Container>
      <MapGL
        id="map"
        mapLib={maplibregl}
        mapStyle={VOYAGER}
        initialViewState={{
          latitude: 57.68477776430862,
          longitude: 11.846957404275882,
          zoom: 10,
          pitch: 0,
        }}
      >
        <GeolocateControl position="top-right" />
        {pins}
      </MapGL>
    </Container>
  )
}

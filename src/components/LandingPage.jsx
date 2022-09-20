import CloseIcon from "@mui/icons-material/Close"
import Box from "@mui/material/Box"
import Divider from "@mui/material/Divider"
import Drawer from "@mui/material/Drawer"
import IconButton from "@mui/material/IconButton"
import Typography from "@mui/material/Typography"
import axios from "axios"
import * as React from "react"
import Map, { GeolocateControl, Marker } from "react-map-gl"
import Pin from "./Pin"
import {
  atom,
  selector,
  useRecoilState,
  useRecoilValue,
  useSetRecoilState,
} from "recoil"
//import maplibregl from 'maplibre-gl';
import "maplibre-gl/dist/maplibre-gl.css"
import DARK from "../dark.json"
import { useQuery } from "@tanstack/react-query"

// Solution to "Uncaught ReferenceError: y is not defined"
// Sauce: https://bytemeta.vip/repo/maplibre/maplibre-gl-js/issues/1011?page=2
// eslint-disable-next-line import/no-webpack-loader-syntax
import maplibregl from "!maplibre-gl" // ! is important here
import maplibreglWorker from "maplibre-gl/dist/maplibre-gl-csp-worker"

maplibregl.workerClass = maplibreglWorker
const chosenInfrastructureIndexAtom = atom({
  key: "chosen-infrastructure-index-atom",
  default: null,
})

const infrastructureAtom = atom({
  key: "infrastructure-atom",
  default: [],
})

const chosenInfrastructureAtom = selector({
  key: "chosen-infrastructure",
  get: ({ get }) => {
    const infrastructure = get(infrastructureAtom)
    const chosenInfrastructureIndex = get(chosenInfrastructureIndexAtom)
    if (infrastructure && chosenInfrastructureIndex !== null) {
      return infrastructure[chosenInfrastructureIndex]
    } else {
      return null
    }
  },
})

/*
// DeckGLOverlay is necessary to use DeckGL with react-map-gl v7
// see: https://deck.gl/docs/api-reference/mapbox/mapbox-overlay
function DeckGLOverlay(props) {
  const overlay = useControl(() => new MapboxOverlay({interleaved:false,...props}));
  overlay.setProps(props);
  return null;
}
*/

const NewMap = ({ infrastructure }) => {
  const [chosenInfrastructureIndex, setChosenInfrastructureIndex] =
    useRecoilState(chosenInfrastructureIndexAtom)

  const pins = React.useMemo(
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
      <Map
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
      </Map>
    </Box>
  )
}

const DescriptionDrawer = () => {
  const [open, setOpen] = React.useState(false)
  const setChosenInfrastructureIndex = useSetRecoilState(
    chosenInfrastructureIndexAtom
  )
  const chosenInfrastructure = useRecoilValue(chosenInfrastructureAtom)

  // Open when a infrastructure is chosen
  React.useEffect(() => {
    if (chosenInfrastructure) {
      setOpen(true)
    }
  }, [chosenInfrastructure])

  const handleDrawerClose = () => {
    setOpen(false)
    setChosenInfrastructureIndex(null)
  }

  return (
    <Drawer anchor="left" open={open} variant="persistent">
      <Box sx={{ minWidth: 200, padding: "10px" }}>
        <Typography sx={{ fontSize: 16 }} color="text.primary" gutterBottom>
          Description
        </Typography>
        <IconButton
          size="small"
          onClick={handleDrawerClose}
          sx={{ position: "absolute", right: "1px", top: "4px" }}
        >
          <CloseIcon />
        </IconButton>
      </Box>
      <Divider />
      <Box sx={{ padding: "10px" }}>
        {chosenInfrastructure && (
          <Box>
            <Typography variant="caption">Name</Typography>
            <Typography variant="button" display="block">
              {chosenInfrastructure.name}
            </Typography>

            <Typography variant="caption" gutterBottom>
              Capacity
            </Typography>
            <Typography variant="body2">
              {chosenInfrastructure.capacity}
            </Typography>

            <Typography variant="caption">Operational</Typography>
            <Typography variant="body2">
              {chosenInfrastructure.operational ? "Yes" : "No"}
            </Typography>

            <Typography variant="caption">Public</Typography>
            <Typography variant="body2">
              {chosenInfrastructure.public ? "Yes" : "No"}
            </Typography>

            <Typography variant="caption">Operational from year</Typography>
            <Typography variant="body2">
              {chosenInfrastructure.operational_from_year}
            </Typography>

            <Typography variant="caption">Type</Typography>
            <Typography variant="body2">{chosenInfrastructure.type}</Typography>

            <Typography variant="caption">Subtype</Typography>
            <Typography variant="body2">
              {chosenInfrastructure.subtype}
            </Typography>

            {chosenInfrastructure.website && (
              <>
                <Typography variant="caption">Website</Typography>
                <Typography variant="body2">
                  {chosenInfrastructure.website}
                </Typography>
              </>
            )}

            {chosenInfrastructure.email && (
              <>
                <Typography variant="caption">Email</Typography>
                <Typography variant="body2">
                  {chosenInfrastructure.email}
                </Typography>
              </>
            )}

            {chosenInfrastructure.telephone && (
              <>
                <Typography variant="caption">Telephone</Typography>
                <Typography variant="body2">
                  {chosenInfrastructure.telephone}
                </Typography>
              </>
            )}
          </Box>
        )}
      </Box>
    </Drawer>
  )
}

const LandingPage = () => {
  const setInfrastructure = useSetRecoilState(infrastructureAtom)
  const { isLoading, isError, data, error } = useQuery(
    ["all_infrastructure"],
    async () => {
      const { data } = await axios(
        window.location.protocol +
          "//" +
          window.location.host +
          "/api/approved_infrastructure"
      )
      return data
    }
  )

  console.log(data)

  React.useEffect(() => {
    setInfrastructure(data)
  }, [data, setInfrastructure])

  if (isLoading) {
    return <h1>Loading ...</h1>
  }
  if (isError) {
    return <h1>Error: {error}</h1>
  }

  return (
    <>
      <NewMap infrastructure={data} />
      <DescriptionDrawer />
    </>
  )
}

export default LandingPage

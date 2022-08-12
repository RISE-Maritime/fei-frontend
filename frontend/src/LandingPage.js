import * as React from "react"
import axios from "axios"
import Box from '@mui/material/Box'

import Map, {NavigationControl} from 'react-map-gl';
import {MapboxOverlay, MapboxOverlayProps} from '@deck.gl/mapbox/typed';
import {useControl} from 'react-map-gl';

import {IconLayer} from '@deck.gl/layers';
import {ScatterplotLayer} from '@deck.gl/layers/typed';

import maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';

import DARK from './dark.json';


const fetchInfrastructure = async () => {
  const {data} = await axios("http://localhost:8000/infrastructure?_end=100&_order=asc&_start=0&_sort=name")
  return data
}

// DeckGLOverlay is necessary to use DeckGL with react-map-gl v7
// see: https://deck.gl/docs/api-reference/mapbox/mapbox-overlay
function DeckGLOverlay(props) {
  const overlay = useControl(() => new MapboxOverlay(props));
  overlay.setProps(props);
  return null;
}


const ICON_MAPPING = {
  marker: {x: 0, y: 0, width: 128, height: 128, mask: true}
};

const data = [
  {
    name: 'Thing 1',
    exits: 1000,
    coordinates: [
      11.578216552734375,
      57.70267973009526
    ]
  },
  {
    name: 'Thing 2',
    exits: 2000,
    coordinates: [
      11.588216552734375,
      57.70267973009526
    ]
  },
  {
    name: 'Thing 3',
    exits: 3000,
    coordinates: [
      11.578216552734375,
      57.75267973009526
    ]
  }
]

function FeiMap() {

  const scatterplotLayer = new ScatterplotLayer({
    id: 'my-scatterplot',
    data: [
      {position: [
        11.578216552734375,
        57.70267973009526
      ], size: 300}
    ],
    getPosition: d => d.position,
    getRadius: d => d.size,
    getFillColor: [255, 0, 0]
  });

  const layer = new IconLayer({
    id: 'icon-layer',
    data,
    pickable: true,
    // iconAtlas and iconMapping are required
    // getIcon: return a string
    iconAtlas: 'https://raw.githubusercontent.com/visgl/deck.gl-data/master/website/icon-atlas.png',
    iconMapping: ICON_MAPPING,
    getIcon: d => 'marker',

    sizeScale: 15,
    getPosition: d => d.coordinates,
    getSize: d => 5,
    getColor: d => [Math.sqrt(d.exits), 140, 0]
  });

  return <Box position="absolute" height="99%" width="99%" zIndex={-100}>
    <Map mapLib={maplibregl} mapStyle={DARK} initialViewState={{
          latitude: 57.68477776430862,
          longitude: 11.846957404275882,
          zoom: 10,
          pitch: 0,
      }}>
        <DeckGLOverlay  layers={[scatterplotLayer, layer]} />
        <NavigationControl />
    </Map>
  </Box>;
}

/*
async function fetchFromAPI() {
    const {data} = await axios("http://localhost:8000/infrastructure?_end=100&_order=asc&_start=0&_sort=name")
    return data
}

const infrastructure = () => {
    
    const {isLoading, isError, data, error} = useQuery(['infrastructure'], fetchFromAPI)
    if (isLoading) {
        console.log("Loading ...")
    }
    console.log(data)
    if (isError) {
        console.log("Error:" + error)
    }

    return data
    
}



const testInfrastructure = {
      "name": "blue",
      "exits": 3233,
       "coordinates": 
              [
                11.578216552734375,
                57.70267973009526
              ]
      }
  
const layerStyle = {
  id: 'point',
  type: 'circle',
  paint: {
    'circle-radius': 10,
    'circle-color': '#007cbf'
  }
};


const Chart = () => {

    const [viewstate, setViewState] = React.useState({
      key: 'viewstate_state',
      default: {
          latitude: 57.68477776430862,
          longitude: 11.846957404275882,
          zoom: 13,
          pitch: 0,
      }
    })
    const [infrastructure, setInfrastructure] = React.useState(null)
    React.useEffect(() => {
      console.log("fetching ...")
      fetchInfrastructure().then(infrastructure => {
        console.log(infrastructure)
        setInfrastructure(infrastructure)}).catch(err => console.log(err))
    },[])

    const layer = new IconLayer({
      id: 'icon-layer',
      testInfrastructure,
      pickable: true,
      // iconAtlas and iconMapping are required
      // getIcon: return a string
      iconAtlas: 'https://raw.githubusercontent.com/visgl/deck.gl-data/master/website/icon-atlas.png',
      iconMapping: ICON_MAPPING,
      getIcon: d => 'marker',
  
      sizeScale: 15,
      getPosition: d => d.coordinates,
      getSize: d => 5,
      getColor: d => [Math.sqrt(d.exits), 140, 0]
    });

    return <Box>
      <DeckGL

            layers={layer}
            viewState={viewstate}
            onViewStateChange={e => setViewState(e.viewState)}      
        >
        <Map mapLib={maplibregl} mapStyle={DARK} />
        </DeckGL>
    </Box>
}

*/

/*
<DeckGL
            layers={layers}
            viewState={viewstate}
            onViewStateChange={e => setViewState(e.viewState)}      
        >
        <Map mapLib={maplibregl} mapStyle={DARK} />
        </DeckGL>
    </Box>
*/

export const LandingPage = () => (  
  <FeiMap />
)
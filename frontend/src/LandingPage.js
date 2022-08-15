import * as React from "react"
import axios from "axios"
import Box from '@mui/material/Box'
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';

import Map from 'react-map-gl';
import {MapboxOverlay} from '@deck.gl/mapbox/typed';
import {useControl} from 'react-map-gl';

import {IconLayer} from '@deck.gl/layers';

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

function renderTooltip(info) {
  const {object, x, y} = info;

  if (info.objects) {
    return (
      <div className="tooltip interactive" style={{left: x, top: y}}>
        {info.objects.map(({name, year, mass, class: meteorClass}) => {
          return (
            <div key={name}>
              <h5>{name}</h5>
              <div>Year: {year || 'unknown'}</div>
              <div>Class: {meteorClass}</div>
              <div>Mass: {mass}g</div>
            </div>
          );
        })}
      </div>
    );
  }

  if (!object) {
    return null;
  }

  return object.cluster ? (
    <div className="tooltip" style={{left: x, top: y}}>
      {object.point_count} records
    </div>
  ) : (
    <div className="tooltip" style={{left: x, top: y}}>
      {object.name} {object.year ? `(${object.year})` : ''}
    </div>
  );
}



function FeiMap() {

  const [hoverInfo, setHoverInfo] = React.useState({})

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
    getSize: d => 2.5,
    getColor: d => [66,179,245],
    onHover: info => setHoverInfo(info),  
    onClick: info => console.log(info)
  });

  return <>
    <Box sx={{position: 'fixed', zIndex:-100, width:'100%', height:'100%'}}>
      <Map mapLib={maplibregl} mapStyle={DARK} initialViewState={{
            latitude: 57.68477776430862,
            longitude: 11.846957404275882,
            zoom: 10,
            pitch: 0,
        }}>
          <DeckGLOverlay  layers={[layer]} />
      </Map>
    </Box>;
    {hoverInfo.object && <Box sx={{top:hoverInfo.y, left:hoverInfo.x, position:'fixed',zIndex:9}}>
        <Card>
          <CardContent>
            <Typography variant="h5" component="div">
              {hoverInfo.object.name}
            </Typography>
          </CardContent>

        </Card>
    </Box>}
  </>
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
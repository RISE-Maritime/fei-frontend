import Box from "@mui/material/Box";
import { useCallback, useContext, useMemo, useState } from "react";
import MapGL, {
  GeolocateControl,
  Layer,
  MapLayerMouseEvent,
  Marker,
  Source,
  useMap,
} from "react-map-gl";
import VOYAGER from "./voyager.json";

import maplibregl from "maplibre-gl"; // ! is important here
import { styled } from "@mui/material";
//import maplibreglWorker from "maplibre-gl/dist/maplibre-gl-csp-worker"
import { useMatch, useNavigate } from "react-router-dom";
import InfrastructurePin from "./InfrastructurePin";
import { useEffect } from "react";
import { useRecoilValue } from "recoil";
import { infrastructureState } from "../../recoil/atoms";
import { CalculationContext } from "../../features/calculation/contexts/CalculationHandler";
import CalculationPopup from "./CalculationPopup";

const Container = styled(Box)`
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
`;

//maplibregl.workerClass = maplibreglWorker
/*
// DeckGLOverlay is necessary to use DeckGL with react-map-gl v7
// see: https://deck.gl/docs/api-reference/mapbox/mapbox-overlay
function DeckGLOverlay(props) {
  const overlay = useControl(() => new MapboxOverlay({interleaved:false,...props}));
  overlay.setProps(props);
  return null;
}
*/

type VoyagePoint = {
  key: string;
  lat: number;
  lng: number;
};

export default function Map() {
  const { infrastructureId = "" } =
    useMatch("/:infrastructureId/")?.params || {};
  const navigate = useNavigate();
  const infrastructure = useRecoilValue(infrastructureState);

  const { map } = useMap();

  const {
    onAddVoyageLeg,
    onRemoveVoyageLeg,
    onSetVesselInformation,
    onSetVoyageInformation,
    vesselInformation,
    voyageLegs,
    voyageData,
    onSetVoyageData,
    enabled,
    setEnabled,
    onReplaceVoyageLegs,
  } = useContext(CalculationContext);

  const [voyagePoints, setVoyagePoints] = useState<VoyagePoint[]>([]);
  const [editingVoyage, setEditingVoyage] = useState(true);

  useEffect(() => {
    const selectedInfrastructure = infrastructure[infrastructureId];
    if (infrastructureId && selectedInfrastructure && map) {
      map.flyTo({
        center: [
          selectedInfrastructure.longitude,
          selectedInfrastructure.latitude,
        ],
        //zoom: 10,
      });
    }
  }, [infrastructureId, infrastructure, map]);

  const pins = useMemo(
    () =>
      Object.values(infrastructure).map((installation: any) => (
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
      )),
    [infrastructure, infrastructureId, navigate]
  );

  const removeVoyagePoint = useCallback(
    (point: VoyagePoint) => {
      const pointIndex = voyagePoints.findIndex((p) => p.key === point.key);

      const isFirst = pointIndex === 0;
      const isLast = pointIndex === voyagePoints.length - 1;

      const firstPoint = isFirst
        ? voyagePoints[0]
        : voyagePoints[pointIndex - 1];
      const secondPoint = isLast ? null : voyagePoints[pointIndex + 1];

      const dist =
        !isLast && secondPoint != null
          ? distanceFromCoordinates(firstPoint, secondPoint)
          : null;

      onReplaceVoyageLegs(
        pointIndex - 1,
        isLast ? 1 : 2,
        dist != null ? { length: parseFloat(dist.toFixed(1)) } : undefined
      );

      setVoyagePoints(
        voyagePoints.filter((oldPoint) => point.key !== oldPoint.key)
      );
    },
    [voyagePoints, onReplaceVoyageLegs]
  );

  const addVoyagePoint = useCallback(
    (e: MapLayerMouseEvent) => {
      if (editingVoyage) {
        const { lng, lat } = e.lngLat;
        if (voyagePoints.length > 0) {
          const lastVoyagePoint = voyagePoints.slice(-1)[0];
          const dist = distanceFromCoordinates(
            { lat, lng },
            { ...lastVoyagePoint }
          );

          onAddVoyageLeg(parseFloat(dist.toFixed(1)));
        }
        setVoyagePoints([
          ...voyagePoints,
          { lng, lat, key: `(${lat},${lng})` },
        ]);
      }
    },
    [voyagePoints, editingVoyage, onAddVoyageLeg]
  );

  const voyageMarkers = useMemo(
    () =>
      voyagePoints.map((point) => (
        <Marker
          key={point.key}
          longitude={point.lng}
          latitude={point.lat}
          anchor="center"
          onClick={(e) => {
            e.originalEvent.stopPropagation();
            return removeVoyagePoint(point);
          }}
        ></Marker>
      )),
    [voyagePoints, removeVoyagePoint]
  );

  const voyageLines = useMemo(() => {
    return (
      <Source
        type="geojson"
        data={{
          type: "Feature",
          properties: {},
          geometry: {
            type: "LineString",
            coordinates: voyagePoints.map((point) => [point.lng, point.lat]),
          },
        }}
      >
        <Layer
          type="line"
          layout={{ "line-join": "round" }}
          paint={{
            "line-width": 3,
            "line-color": "#90caf9",
          }}
        />
      </Source>
    );
  }, [voyagePoints]);

  const popups = useMemo(() => {
    return voyagePoints.map((vp, i) => {
      if (i < 1) return null;

      const prevPoint = voyagePoints[i - 1];
      const coord = halfwayPoint(vp, prevPoint);
      console.log(vp, coord);
      return (
        <CalculationPopup
          key={i}
          index={i - 1}
          coord={coord}
          onSetVoyageInformation={onSetVoyageInformation}
          voyageLeg={voyageLegs[i - 1]}
        />
      );
    });
  }, [voyagePoints, onSetVoyageInformation, voyageLegs]);

  return (
    <Container>
      <MapGL
        id="map"
        mapLib={maplibregl}
        mapStyle={VOYAGER as any}
        initialViewState={{
          latitude: 57.68477776430862,
          longitude: 11.846957404275882,
          zoom: 10,
          pitch: 0,
        }}
        onClick={addVoyagePoint}
      >
        <GeolocateControl position="top-right" />
        {pins}
        {voyageMarkers}
        {voyageLines}
        {voyagePoints.length > 1 && popups}
      </MapGL>
    </Container>
  );
}

type Point = {
  lng: number;
  lat: number;
};

const EARTH_RADIUS_KM = 3963;

function distanceFromCoordinates(p1: Point, p2: Point): number {
  const lat1 = p1.lat * (Math.PI / 180);
  const lat2 = p2.lat * (Math.PI / 180);
  const lng1 = p1.lng * (Math.PI / 180);
  const lng2 = p2.lng * (Math.PI / 180);

  return (
    Math.acos(
      Math.sin(lat1) * Math.sin(lat2) +
        Math.cos(lat1) * Math.cos(lat2) * Math.cos(lng2 - lng1)
    ) * EARTH_RADIUS_KM
  );
}

function halfwayPoint(p1: Point, p2: Point): Point {
  const lat1 = p1.lat * (Math.PI / 180);
  const lat2 = p2.lat * (Math.PI / 180);
  const lng1 = p1.lng * (Math.PI / 180);
  const lng2 = p2.lng * (Math.PI / 180);

  const dLon = (p2.lng - p1.lng) * (Math.PI / 180);

  const Bx = Math.cos(lat2) * Math.cos(dLon);
  const By = Math.cos(lat2) * Math.sin(dLon);
  const lat3 = Math.atan2(
    Math.sin(lat1) + Math.sin(lat2),
    Math.sqrt((Math.cos(lat1) + Bx) * (Math.cos(lat1) + Bx) + By * By)
  );
  const lon3 = lng1 + Math.atan2(By, Math.cos(lat1) + Bx);

  const lat = lat3 * (180 / Math.PI);
  const lng = lon3 * (180 / Math.PI);

  return {
    lat,
    lng,
  };
}

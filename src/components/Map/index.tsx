import React, {
  useEffect,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react';
import MapGL, {
  GeolocateControl,
  Layer,
  MapLayerMouseEvent,
  Marker,
  Source,
  useMap,
} from 'react-map-gl';
import VOYAGER from './voyager.json';

import maplibregl from 'maplibre-gl'; // ! is important here
// import maplibreglWorker from "maplibre-gl/dist/maplibre-gl-csp-worker";

import InfrastructurePin from './InfrastructurePin';
import { useRecoilValue } from 'recoil';
import { infrastructureState } from '../../recoil/atoms';
import { CalculationContext } from '../../features/calculation/contexts/CalculationHandler';
import CalculationPopup from './CalculationPopup';
import useInstallationSelection from '../../features/infrastructure/useInstallationSelection';
import useFilter from '../../features/infrastructure/useFilter';
import useActiveFunctions from '../Sidemenu/useActiveFunctions';
import VoyageMapEdit from '../../features/calculation/Components/VoyageMapEdit';
import styled from 'styled-components/macro';
import distance from '@turf/distance';
import { useHeatmapLayer } from '../../features/scenario/hooks/map';
import HexTooltip from '../../features/scenario/components/HexTooltip';
import { H3CellAggregation } from '../../features/scenario/hooks/useScenarioData';
import { LocationSelectionContext } from '../SubmissionForm/contexts/LocationSelectionHandler';
import MapLocationSelection from '../SubmissionForm/MapLocationSelection';

type VoyagePoint = {
  key: string;
  lat: number;
  lng: number;
};

type MouseCoordinates = {
  lat: number;
  lng: number;
  x: number;
  y: number;
};

export default function Map() {
  const { selectInstallation, selectedInstallation } =
    useInstallationSelection();
  const infrastructure = useRecoilValue(infrastructureState);
  const { isFilterActive, isAnyFilterActive, operational, filterOperational } =
    useFilter();
  const { map } = useMap();
  const { isIndexActive } = useActiveFunctions();
  const showScenario = isIndexActive(1);
  const [mouseCoordinates, setMouseCoordinates] =
    useState<MouseCoordinates | null>(null);
  const [selectedScenarioHex, setSelectedScenarioHex] =
    useState<H3CellAggregation | null>(null);

  const heatmapLayer = useHeatmapLayer(selectedScenarioHex);

  const {
    onAddVoyageLeg,
    onSetVoyageInformation,
    voyageLegs,
    onReplaceVoyageLegs,
    editingVoyage,
    voyageByMap,
  } = useContext(CalculationContext);

  const { onSelectCoordinates, cancelSelection, isSelectingLocation } =
    useContext(LocationSelectionContext);

  const [voyagePoints, setVoyagePoints] = useState<VoyagePoint[]>([]);

  useEffect(() => {
    if (selectedInstallation && map) {
      map.flyTo({
        center: [selectedInstallation.longitude, selectedInstallation.latitude],
        //zoom: 10,
      });
    }
  }, [selectedInstallation, map]);

  useEffect(() => {
    // Add layer if not present
    if (showScenario && !map?.getMap().getLayer(heatmapLayer.id)) {
      map?.getMap().addLayer(heatmapLayer);
    } else if (!showScenario && map?.getMap().getLayer(heatmapLayer.id)) {
      map?.getMap().removeLayer(heatmapLayer.id);
    }
  }, [map, showScenario, heatmapLayer]);

  useEffect(() => {
    if (voyageLegs.length <= 0) setVoyagePoints([]);
  }, [voyageLegs]);

  const pins = useMemo(
    () =>
      isIndexActive(0) // TODO: Don't have to use indexes, should be able to use names as well
        ? Object.values(infrastructure)
            .filter(
              (infra) =>
                !isAnyFilterActive() ||
                isFilterActive(
                  `${infra.subtype.replace(' ', '')}${infra.type}` as any
                )
            )
            .filter(
              (infra) =>
                !operational || filterOperational(infra.operational_from_year)
            )
            .map((infra) => (
              <Marker
                key={infra.id}
                longitude={infra.longitude}
                latitude={infra.latitude}
                anchor="bottom"
                onClick={() => selectInstallation(infra.id)}
              >
                <InfrastructurePin
                  infrastructure={infra}
                  selected={infra.id === selectedInstallation?.id}
                />
              </Marker>
            ))
        : [],
    [
      isIndexActive,
      infrastructure,
      isAnyFilterActive,
      isFilterActive,
      operational,
      filterOperational,
      selectedInstallation?.id,
      selectInstallation,
    ]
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
        !isLast && !isFirst && secondPoint != null
          ? distanceFromCoordinates(firstPoint, secondPoint)
          : null;

      onReplaceVoyageLegs(
        Math.max(pointIndex - 1, 0),
        isLast ? 1 : 2,
        dist != null ? { length: parseFloat(dist.toFixed(1)) } : undefined
      );

      setVoyagePoints(
        voyagePoints.filter((oldPoint) => point.key !== oldPoint.key)
      );
    },
    [voyagePoints, onReplaceVoyageLegs]
  );

  const onMapClick = useCallback(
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

      if (isSelectingLocation) {
        const { lng, lat } = e.lngLat;
        onSelectCoordinates?.(lat, lng);
      }
    },
    [
      voyagePoints,
      editingVoyage,
      onAddVoyageLeg,
      isSelectingLocation,
      onSelectCoordinates,
    ]
  );

  const voyageMarkers = useMemo(
    () =>
      voyagePoints?.map((point, i) => (
        <VoyageMarker
          draggable
          onDrag={(e) => {
            setVoyagePoints((old) => {
              old[i].lat = e.lngLat.lat;
              old[i].lng = e.lngLat.lng;
              return [...old];
            });
          }}
          editingVoyage={editingVoyage}
          key={point.key}
          longitude={point.lng}
          latitude={point.lat}
          anchor="center"
          onClick={(e) => {
            e.originalEvent.stopPropagation();
            return removeVoyagePoint(point);
          }}
        ></VoyageMarker>
      )),
    [voyagePoints, removeVoyagePoint, editingVoyage]
  );

  const voyageLines = useMemo(() => {
    return (
      <Source
        type="geojson"
        data={{
          type: 'Feature',
          properties: {},
          geometry: {
            type: 'LineString',
            coordinates: voyagePoints.map((point) => [point.lng, point.lat]),
          },
        }}
      >
        <Layer
          type="line"
          layout={{ 'line-join': 'round' }}
          paint={{
            'line-width': 3,
            'line-color': '#90caf9',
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

  const crossHairCursor = (editingVoyage && voyageByMap) || isSelectingLocation;
  return (
    <>
      <MapGL
        cursor={crossHairCursor ? 'crosshair' : 'auto'}
        id="map"
        mapLib={maplibregl}
        mapStyle={VOYAGER as any}
        initialViewState={{
          latitude: 57.68477776430862,
          longitude: 11.846957404275882,
          zoom: 10,
          pitch: 0,
        }}
        onClick={onMapClick}
        onMouseMove={(e) =>
          setMouseCoordinates({
            lat: e.lngLat.lat,
            lng: e.lngLat.lng,
            x: e.point.x,
            y: e.point.y,
          })
        }
        onMouseOut={(e) => setMouseCoordinates(null)}
      >
        <HexTooltip
          lat={mouseCoordinates?.lat}
          lng={mouseCoordinates?.lng}
          x={mouseCoordinates?.x}
          y={mouseCoordinates?.y}
          setSelectedHex={setSelectedScenarioHex}
        />
        <GeolocateControl position="top-right" />
        {pins}
        {isIndexActive(2) && voyageMarkers}
        {isIndexActive(2) && voyageLines}
        {isIndexActive(2) && voyagePoints.length > 1 && popups}
      </MapGL>
      {isSelectingLocation && isIndexActive(0) && <MapLocationSelection />}
      {editingVoyage && isIndexActive(2) && <VoyageMapEdit />}
    </>
  );
}

const VoyageMarker = styled(Marker)<{ editingVoyage?: boolean }>`
  ${({ editingVoyage }) => editingVoyage && `cursor: e-resize !important;`}
`;

type Point = {
  lng: number;
  lat: number;
};

function distanceFromCoordinates(p1: Point, p2: Point): number {
  return distance([p1.lng, p1.lat], [p2.lng, p2.lat], {
    units: 'nauticalmiles',
  });
}

/**
 * Halfwaypoint between p1 and p2
 */
function halfwayPoint(p1: Point, p2: Point): Point {
  const lat1 = p1.lat * (Math.PI / 180);
  const lat2 = p2.lat * (Math.PI / 180);
  const lng1 = p1.lng * (Math.PI / 180);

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

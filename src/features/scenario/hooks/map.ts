import { H3ClusterLayer } from '@deck.gl/geo-layers/typed';
import { MapboxLayer } from '@deck.gl/mapbox/typed';
import hexRgb from 'hex-rgb';
import useScenarioData, { H3CellAggregation } from './useScenarioData';
import { useCallback, useEffect, useRef } from 'react';
import useSelectShipCategory from './useSelectShipCategory';
import { da } from 'date-fns/locale';

const MAX_ALPHA = 200;

type ObjectInfo = { index: number; data: H3CellAggregation[] };

export const useHeatmapLayer = (
  selectedCellAggregation: H3CellAggregation | null | undefined
) => {
  const { data } = useScenarioData();
  const { getSelectedShipCategory } = useSelectShipCategory();
  const selectedTypeOfShipAndCargoType = getSelectedShipCategory();

  const getFillColor = useCallback(
    (d: any, objectInfo: any) => {
      const maxValue = data?.maxEnergy ?? 1;

      // Type seems to be wrong
      const value = data?.h3cells[objectInfo.index].energy ?? 0;
      const fraction = value / maxValue;
      const alpha = MAX_ALPHA - MAX_ALPHA * Math.pow(fraction - 1, 2);

      return hexRgb('#482d55', { format: 'array', alpha });
    },
    [data]
  );

  const getLineWidth = useCallback(
    (d: any, objectInfo: any) => {
      if (
        selectedCellAggregation &&
        selectedCellAggregation?.h3cell[0] ===
          objectInfo.data[objectInfo.index].h3cell[0]
      ) {
        return 5;
      }

      return 1;
    },
    [selectedCellAggregation]
  );

  const mapRef = useRef(
    new MapboxLayer<
      H3ClusterLayer<H3CellAggregation, { type: typeof H3ClusterLayer }>
    >({
      id: `scenario`,
      data: data?.h3cells,
      pickable: true,
      stroked: true,
      filled: true,
      extruded: false,
      getHexagons: (d) => d.h3cell,
      getLineColor: (d) => [255, 255, 255, 255],
      getLineWidth: (d) => 10000,
      lineWidthUnits: 'pixels',
      lineWidthMinPixels: 1,
      type: H3ClusterLayer,
    })
  );

  useEffect(() => {
    mapRef.current.setProps({
      id: 'scenario',
      getFillColor,
      getLineWidth,
      data: data?.h3cells,
      updateTriggers: {
        getFillColor: [data, selectedCellAggregation],
        getLineWidth: [selectedCellAggregation],
      },
    });
  }, [
    data,
    getFillColor,
    selectedCellAggregation,
    selectedTypeOfShipAndCargoType,
    getLineWidth,
  ]);

  return mapRef.current;
};

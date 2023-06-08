import { format, startOfDay, subDays, subMonths } from 'date-fns';
import humps from 'humps';
import { useEffect, useState } from 'react';
import useSelectShipCategory from './useSelectShipCategory';

export type H3CellAggregation = {
  h3cell: string[];
  energy: number;
  carbonDioxide: number;
};

export type Scenario = {
  startTime: string;
  endTime: string;
  totalEnergy: number;
  totalCarbonDioxide: number;
  maxEnergy: number;
  maxCarbonDioxide: number;
  h3cells: H3CellAggregation[];
};

export const PAST_MONTHS = 3;

export default function useScenarioData() {
  const { getSelectedShipCategory } = useSelectShipCategory();
  const shipCategory = getSelectedShipCategory();
  const [{ data, isLoading, error }, setState] = useState<{
    data?: Scenario;
    isLoading: boolean;
    error: Error | null;
  }>({ isLoading: true, error: null });

  useEffect(() => {
    const timeFormat = "yyyy-MM-dd'T'HH:mm:ss";
    const startTime = format(
      startOfDay(subMonths(new Date(), PAST_MONTHS)),
      timeFormat
    );
    const endTime = format(startOfDay(new Date()), timeFormat);

    setState(({ data }) => ({ isLoading: true, data, error: null }));
    fetch(
      `/api/ais_aggregations?start_time=${startTime}&end_time=${endTime}` +
        (shipCategory ? `&ship_category=${shipCategory}` : '')
    )
      .then((response) => {
        if (response.ok) {
          return response.json();
        } else {
          throw new Error(response.status + ' - ' + response.statusText);
        }
      })
      .then((data) =>
        setState({
          data: JSON.parse(humps.camelize(JSON.stringify(data))),
          isLoading: false,
          error: null,
        })
      )
      .catch((error) => setState({ data: undefined, isLoading: false, error }));
  }, [shipCategory]);

  return { data, isLoading, error };
}

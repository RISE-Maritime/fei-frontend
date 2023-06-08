import { useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';

export type ShipCategory =
  | 'high_speed_crafts'
  | 'special_crafts'
  | 'passenger'
  | 'general_cargo'
  | 'tanker'
  | 'misc';

export default function useSelectShipCategory() {
  const [searchParams, setSearchParams] = useSearchParams();

  const getSelectedCategory = useCallback(
    () => searchParams.get('shipCategory') as ShipCategory | undefined,
    [searchParams]
  );

  const selectCategory = useCallback(
    (shipCategory: ShipCategory | 'all') => {
      setSearchParams((prev) => {
        prev.delete('shipCategory');
        if (shipCategory === 'all') {
          return [...prev.entries()];
        }
        return [...prev.entries(), ['shipCategory', String(shipCategory)]];
      });
    },
    [setSearchParams]
  );

  return {
    getSelectedShipCategory: getSelectedCategory,
    selectShipCategory: selectCategory,
  };
}

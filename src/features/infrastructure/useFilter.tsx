import { useCallback } from "react";
import { useSearchParams } from "react-router-dom";

type FilterKey =
  | "liquidhydrogen"
  | "compressedhydrogen"
  | "chargingelectricity"
  | "landcurrentelectricity";

const FILTER_QUERY_NAME = "filter";

const useFilter = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const activeFilters = searchParams.getAll(FILTER_QUERY_NAME) as FilterKey[];

  const isFilterActive = useCallback(
    (key: FilterKey) => activeFilters.some((filter) => filter === key),
    [activeFilters]
  );

  const toggleFilters = useCallback(
    (keys: FilterKey[]) => {
      const newActive = keys.every(isFilterActive)
        ? activeFilters.filter((filter) => !keys.includes(filter as any))
        : [...keys, ...activeFilters];
      setSearchParams((prev) => {
        prev.delete(FILTER_QUERY_NAME);
        return [
          ...prev.entries(),
          ...newActive.map((active): [string, string] => [
            FILTER_QUERY_NAME,
            active,
          ]),
        ];
      });
    },

    [activeFilters, isFilterActive, setSearchParams]
  );

  const clearFilters = useCallback(() => {
    setSearchParams((prev) => {
      prev.delete(FILTER_QUERY_NAME);
      return [...prev.entries()];
    });
  }, [setSearchParams]);

  const isAnyFilterActive = useCallback(
    () => activeFilters.length > 0,
    [activeFilters]
  );

  return {
    isFilterActive,
    toggleFilters,
    isAnyFilterActive,
    clearFilters,
    activeFilters,
  };
};

export default useFilter;

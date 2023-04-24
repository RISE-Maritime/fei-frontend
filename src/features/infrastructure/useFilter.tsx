import { useCallback } from "react";
import { useSearchParams } from "react-router-dom";

type FilterKey =
  | "liquidhydrogen"
  | "compressedhydrogen"
  | "chargingelectricity"
  | "landcurrentelectricity";

const FILTER_QUERY_NAME = "filter";
const OPERATIONAL_QUERY_NAME = "operational";

const useFilter = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const activeFilters = searchParams.getAll(FILTER_QUERY_NAME) as FilterKey[];
  const operational = searchParams.get(OPERATIONAL_QUERY_NAME);

  const filterOperational = (time?: number) => {
    if (!time) return false;
    const date = new Date(time);
    const now = new Date();

    const diffYears =
      (date.getTime() - now.getTime()) / (1000 * 60 * 60 * 24 * 365);

    switch (operational) {
      case null:
        return true;
      case "10yearsago":
        return diffYears >= -10;
      case "5yearsago":
        return diffYears >= -5;
      case "now":
        return now > date;
      case "in5years":
        return diffYears <= 5;
      case "in10years":
        return diffYears <= 10;
      default:
        return true;
    }
  };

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

  const setOperational = useCallback(
    (operationalSince: string | null) => {
      setSearchParams((prev) => {
        prev.delete(OPERATIONAL_QUERY_NAME);
        if (operationalSince !== null) {
          return [
            ...prev.entries(),
            [OPERATIONAL_QUERY_NAME, operationalSince],
          ];
        }

        return [...prev.entries()];
      });
    },
    [setSearchParams]
  );

  const clearFilters = useCallback(() => {
    setSearchParams((prev) => {
      prev.delete(FILTER_QUERY_NAME);
      prev.delete(OPERATIONAL_QUERY_NAME);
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
    setOperational,
    operational,
    filterOperational,
  };
};

export default useFilter;

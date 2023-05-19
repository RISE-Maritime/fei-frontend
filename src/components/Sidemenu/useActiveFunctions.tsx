import { useCallback, useEffect } from "react";
import { useSearchParams } from "react-router-dom";

let initiated = false;

const useActiveFunctions = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeFunctionIndexes = searchParams
    .getAll("active")
    .map((str) => parseInt(str));

  const isIndexActive = useCallback(
    (i: number) => activeFunctionIndexes.includes(i),
    [activeFunctionIndexes]
  );

  useEffect(() => {
    if (!searchParams.has("active") && !initiated)
      setSearchParams({ active: "0" });

    initiated = true;
  });

  const toggleIndexActive = useCallback(
    (i: number) => {
      const newActive = isIndexActive(i)
        ? activeFunctionIndexes
            .filter((currIndex) => currIndex !== i)
            .map((num) => num.toString())
        : [i.toString(), ...activeFunctionIndexes.map((num) => num.toString())];
      setSearchParams((prev) => {
        prev.delete("active");
        return [
          ...prev.entries(),
          ...newActive.map((active): [string, string] => ["active", active]),
        ];
      });
    },
    [activeFunctionIndexes, setSearchParams, isIndexActive]
  );

  const setIndexActive = useCallback(
    (i: number) => {
      if (isIndexActive(i)) return;

      const newActive = [
        i.toString(),
        ...activeFunctionIndexes.map((num) => num.toString()),
      ];
      setSearchParams((prev) => {
        prev.delete("active");
        return [
          ...prev.entries(),
          ...newActive.map((active): [string, string] => ["active", active]),
        ];
      });
    },
    [activeFunctionIndexes, isIndexActive, setSearchParams]
  );

  return {
    isIndexActive,
    toggleIndexActive,
    setIndexActive,
  };
};

export default useActiveFunctions;

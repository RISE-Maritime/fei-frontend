import { useCallback, useMemo } from "react";
import {
  createSearchParams,
  useMatch,
  useNavigate,
  useSearchParams,
} from "react-router-dom";
import { useRecoilValue } from "recoil";
import { infrastructureState } from "../../recoil/atoms";

const useInstallationSelection = () => {
  const navigate = useNavigate();
  const [search, _] = useSearchParams();
  const infrastructure = useRecoilValue(infrastructureState);
  const selectedInstallationId = useMatch("/:infrastructureId/")?.params
    .infrastructureId;

  const selectInstallation = useCallback(
    (installationId: number) =>
      navigate({
        pathname: `/${installationId}`,
        search: `?${createSearchParams(search)}`,
      }),
    [navigate, search]
  );

  const deselectInstallation = useCallback(
    () => navigate({ pathname: `/`, search: `?${createSearchParams(search)}` }),
    [navigate, search]
  );

  const selectedInstallation = useMemo(
    () =>
      selectedInstallationId != null
        ? infrastructure[selectedInstallationId]
        : null,
    [infrastructure, selectedInstallationId]
  );

  const isInstallationSelected = useCallback(
    (installationId: number) => installationId === selectedInstallation?.id,
    [selectedInstallation]
  );

  return {
    selectInstallation,
    deselectInstallation,
    selectedInstallation,
    isInstallationSelected,
  };
};

export default useInstallationSelection;

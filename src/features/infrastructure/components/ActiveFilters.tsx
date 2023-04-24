import React from "react";
import { useTranslation } from "react-i18next";
import styled from "styled-components/macro";
import { Button } from "../../../common/buttons";
import RemovableChip from "../../../common/components/RemovableChip";
import { Flex } from "../../../common/containers";
import useFilter from "../useFilter";

type Props = {};

const ActiveFilters: React.FC<Props> = (props) => {
  const { t } = useTranslation();
  const {
    toggleFilters,
    clearFilters,
    activeFilters,
    operational,
    setOperational,
  } = useFilter();

  const translations = new Map([
    ["chargingelectricity", t("typesubtype.chargingelectricity")],
    ["compressedhydrogen", t("typesubtype.compressedhydrogen")],
    ["landcurrentelectricity", t("typesubtype.landcurrentelectricity")],
    ["liquidhydrogen", t("typesubtype.liquidhydrogen")],
  ]);

  const operationalTranslations = new Map([
    ["10yearsago", t("search.10yearsago")],
    ["5yearsago", t("search.5yearsago")],
    ["now", t("search.now")],
    ["in5years", t("search.in5years")],
    ["in10years", t("search.in10years")],
  ]);

  return activeFilters.length > 0 || !!operational ? (
    <StyledFlex wrap align="center" gap="xs">
      {activeFilters.map((filter) => (
        <RemovableChip key={filter} onClose={() => toggleFilters([filter])}>
          {translations.get(filter)}
        </RemovableChip>
      ))}
      {!!operational && (
        <RemovableChip onClose={() => setOperational(null)}>
          {operationalTranslations.get(operational)}
        </RemovableChip>
      )}
      <StyledButton type="reset" variant="text" onClick={clearFilters}>
        {t("actions.clear")}
      </StyledButton>
    </StyledFlex>
  ) : null;
};

const StyledFlex = styled(Flex)`
  max-width: 400px;
  padding: ${({ theme }) => theme.spacing.sm} 0;
`;

const StyledButton = styled(Button)`
  padding: 0;
`;

export default ActiveFilters;

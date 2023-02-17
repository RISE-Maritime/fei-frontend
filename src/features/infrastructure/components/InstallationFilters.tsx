import React from "react";
import { faFilter } from "@fortawesome/free-solid-svg-icons";
import Popover from "../../../common/components/Popover";
import { ActionButton, Button } from "../../../common/buttons";
import { Icon } from "../../../common/components";
import { useTranslation } from "react-i18next";
import styled from "styled-components/macro";
import { Grid } from "../../../common/containers";
import Checkbox from "../../../common/components/Checkbox";
import useFilter from "../useFilter";

type Props = {};

const InstallationFilters: React.FC<Props> = (props) => {
  const { t } = useTranslation();
  return (
    <Popover
      align="end"
      trigger={
        <ActionButton icon={<Icon icon={faFilter} />}>
          {t("search.filter")}
        </ActionButton>
      }
    >
      <FilterBox />
    </Popover>
  );
};

const FilterBox: React.FC<{}> = (props) => {
  const { t } = useTranslation();
  const { isFilterActive, toggleFilters, clearFilters } = useFilter();
  return (
    <Grid gap="8px" columnsTemplate="1fr 9fr">
      <ResetButton onClick={clearFilters} variant="text">
        {t("actions.clear")}
      </ResetButton>
      <Category>
        <Checkbox
          checked={isFilterActive("liquid") && isFilterActive("compressed")}
          onCheckedChange={() => toggleFilters(["liquid", "compressed"])}
          id="filter_hydrogen"
          label={t("typesubtype.hydrogen")}
        />
      </Category>
      <Indented>
        <Checkbox
          checked={isFilterActive("liquid")}
          onCheckedChange={() => toggleFilters(["liquid"])}
          id="filter_liquid"
          label={t("typesubtype.liquid")}
        />
      </Indented>
      <Indented>
        <Checkbox
          checked={isFilterActive("compressed")}
          onCheckedChange={() => toggleFilters(["compressed"])}
          id="filter_compressed"
          label={t("typesubtype.compressed")}
        />
      </Indented>
      <Category>
        <Checkbox
          checked={isFilterActive("charging") && isFilterActive("land")}
          onCheckedChange={() => toggleFilters(["charging", "land"])}
          id="filter_electricity"
          label={t("typesubtype.electricity")}
        />
      </Category>
      <Indented>
        <Checkbox
          checked={isFilterActive("charging")}
          onCheckedChange={() => toggleFilters(["charging"])}
          id="filter_charging"
          label={t("typesubtype.charging")}
        />
      </Indented>
      <Indented>
        <Checkbox
          checked={isFilterActive("land")}
          onCheckedChange={() => toggleFilters(["land"])}
          id="filter_landcurrent"
          label={t("typesubtype.landcurrent")}
        />
      </Indented>
    </Grid>
  );
};

const ResetButton = styled(Button)`
  position: absolute;
  top: ${({ theme }) => theme.spacing.xs};
  right: ${({ theme }) => theme.spacing.xs};
`;

const Category = styled.div`
  grid-column-start: span 2;
`;
const Indented = styled.div`
  grid-column-start: 2;
`;

export default InstallationFilters;

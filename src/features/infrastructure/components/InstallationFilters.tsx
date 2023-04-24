import React from "react";
import { faFilter } from "@fortawesome/free-solid-svg-icons";
import Popover from "../../../common/components/Popover";
import { ActionButton, Button } from "../../../common/buttons";
import { Icon } from "../../../common/components";
import { useTranslation } from "react-i18next";
import styled from "styled-components/macro";
import { Grid } from "../../../common/containers";
import Checkbox from "../../../common/input/Checkbox";
import useFilter from "../useFilter";
import { Select } from "../../../common/input";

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
  const {
    isFilterActive,
    toggleFilters,
    clearFilters,
    operational,
    setOperational,
  } = useFilter();
  return (
    <StyledGrid gap="xs" columnsTemplate="1fr 9fr">
      <ResetButton type="reset" onClick={clearFilters} variant="text">
        {t("actions.clear")}
      </ResetButton>
      <Category>
        <Checkbox
          checked={
            isFilterActive("liquidhydrogen") &&
            isFilterActive("compressedhydrogen")
          }
          onCheckedChange={() =>
            toggleFilters(["liquidhydrogen", "compressedhydrogen"])
          }
          id="filter_hydrogen"
          label={t("typesubtype.hydrogen")}
        />
      </Category>
      <Indented>
        <Checkbox
          checked={isFilterActive("liquidhydrogen")}
          onCheckedChange={() => toggleFilters(["liquidhydrogen"])}
          id="filter_liquid"
          label={t("typesubtype.liquid")}
        />
      </Indented>
      <Indented>
        <Checkbox
          checked={isFilterActive("compressedhydrogen")}
          onCheckedChange={() => toggleFilters(["compressedhydrogen"])}
          id="filter_compressed"
          label={t("typesubtype.compressed")}
        />
      </Indented>
      <Category>
        <Checkbox
          checked={
            isFilterActive("chargingelectricity") &&
            isFilterActive("landcurrentelectricity")
          }
          onCheckedChange={() =>
            toggleFilters(["chargingelectricity", "landcurrentelectricity"])
          }
          id="filter_electricity"
          label={t("typesubtype.electricity")}
        />
      </Category>
      <Indented>
        <Checkbox
          checked={isFilterActive("chargingelectricity")}
          onCheckedChange={() => toggleFilters(["chargingelectricity"])}
          id="filter_charging"
          label={t("typesubtype.charging")}
        />
      </Indented>
      <Indented>
        <Checkbox
          checked={isFilterActive("landcurrentelectricity")}
          onCheckedChange={() => toggleFilters(["landcurrentelectricity"])}
          id="filter_landcurrent"
          label={t("typesubtype.landcurrent")}
        />
      </Indented>
      <Category>
        <Checkbox
          checked={!!operational}
          onCheckedChange={(checked) => {
            console.log(checked);
            setOperational(!checked ? null : "10yearsago");
          }}
          id="filter_on_operational"
          label={t("search.filterOnOperational")}
        />
      </Category>
      <Indented>
        <Select
          disabled={!operational}
          side="bottom"
          items={[
            {
              name: t("search.10yearsago"),
              key: "10yearsago",
            },
            {
              name: t("search.5yearsago"),
              key: "5yearsago",
            },
            {
              name: t("search.now"),
              key: "now",
            },
            {
              name: t("search.in5years"),
              key: "in5years",
            },
            {
              name: t("search.in10years"),
              key: "in10years",
            },
          ]}
          selectedItem={operational}
          onChange={(key) => {
            setOperational(key);
          }}
        />
      </Indented>
    </StyledGrid>
  );
};

const StyledGrid = styled(Grid)`
  width: 280px;
`;

const ResetButton = styled(Button)`
  position: absolute;
  top: 2px;
  right: 2px;
`;

const Category = styled.div`
  grid-column-start: span 2;
`;
const Indented = styled.div`
  grid-column-start: 2;
`;

export default InstallationFilters;

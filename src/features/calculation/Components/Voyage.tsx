import React, { useContext } from "react";
import styled from "styled-components/macro";
import { VoyageLeg } from "../types/calculationTypes";
import { Flex, Grid } from "../../../common/containers";
import { useTranslation } from "react-i18next";
import { Header } from "../../../common/text";
import VoyageNoData from "./VoyageNoData";
import { faClose, faPlus } from "@fortawesome/free-solid-svg-icons";
import { IconButton } from "../../../common/buttons";
import EditAll, { TableIcon, VoyageInput } from "./EditAll";
import SaveMenu, { LocalSubHeader } from "./SaveMenu";
import { getFromLocalStorage } from "../utils/calculationLocalStorage";
import { CalculationNameContext } from "../contexts/CalculationNameHandler";

interface Props {
  setVoyageInformation: (index: number, leg: Partial<VoyageLeg>) => void;
  onEditAll: (leg: Partial<VoyageLeg>) => void;
  addVoyageLeg: () => void;
  removeVoyageLeg: (index: number) => void;
  voyageLegs: Array<Partial<VoyageLeg>>;
  editingVoyage: boolean;
  setEditingVoyage: (editing: boolean) => void;
  clearVoyageLegs: () => void;
  voyageByMap: boolean;
  overrideVoyageLegs: (voyageLegs: Array<Partial<VoyageLeg>>) => void;
}

const Voyage: React.FC<Props> = ({
  voyageLegs: voyageInformation = [],
  setVoyageInformation,
  addVoyageLeg,
  removeVoyageLeg,
  editingVoyage,
  setEditingVoyage,
  clearVoyageLegs,
  voyageByMap,
  onEditAll,
  overrideVoyageLegs,
}) => {
  const { t } = useTranslation();
  const { savedVoyageName, setSavedVoyageName } = useContext(
    CalculationNameContext
  );

  const onOpenVoyage = (name: string) => {
    const data = getFromLocalStorage("voyage", name);
    setSavedVoyageName(name);
    overrideVoyageLegs(data);
  };

  const onSaveVoyage = (name: string) => {
    setSavedVoyageName(name);
  };

  const clearSavedName = (name: string) => {
    if (name === savedVoyageName) {
      setSavedVoyageName("");
    }
  };

  return (
    <>
      <Section>
        <Flex align="center" justify="space-between">
          <Flex column align="flex-start" gap="xs">
            <Header type="h2">{t("calculationInput.routeData")}</Header>
            {savedVoyageName && (
              <LocalSubHeader>{savedVoyageName}</LocalSubHeader>
            )}
          </Flex>
          <SaveMenu
            type="voyage"
            voyageData={voyageInformation}
            onOpen={onOpenVoyage}
            onSave={onSaveVoyage}
            onDelete={clearSavedName}
            storedName={savedVoyageName}
          />
        </Flex>
        {voyageInformation.length <= 0 && (
          <VoyageNoData
            onListClick={() => {
              setEditingVoyage(false);
              addVoyageLeg();
            }}
            onMapClick={() => {
              setEditingVoyage(true);
            }}
          />
        )}
        {voyageInformation.length > 0 && (
          <VoyageGrid columnsTemplate="1fr 1fr 1fr 30px">
            <Cell>
              <CellLabel>{t("calculationInput.voyage.length")}</CellLabel>
            </Cell>
            <Cell>
              <CellLabel>{t("calculationInput.voyage.draft")}</CellLabel>
            </Cell>
            <Cell>
              <CellLabel>{t("calculationInput.voyage.speed")}</CellLabel>
            </Cell>
            <span></span>
            {voyageInformation.map((voyage, i) => (
              <React.Fragment key={i}>
                <VoyageInput
                  className="input-first"
                  disabled={voyageByMap}
                  type="number"
                  onChange={(e) =>
                    setVoyageInformation(i, {
                      ...voyage,
                      length: Number.parseFloat(e.target.value ?? "0") ?? 0,
                    })
                  }
                  value={voyage.length ?? ""}
                  unit="nm"
                />
                <VoyageInput
                  type="number"
                  onChange={(e) =>
                    setVoyageInformation(i, {
                      ...voyage,
                      depth: Math.min(
                        Number.parseFloat(e.target.value ?? "0") ?? 0,
                        25
                      ),
                    })
                  }
                  value={voyage.depth ?? ""}
                  unit="m"
                />
                <VoyageInput
                  type="number"
                  onChange={(e) =>
                    setVoyageInformation(i, {
                      ...voyage,
                      speed: Math.min(
                        Number.parseFloat(e.target.value ?? "0") ?? 0,
                        50
                      ),
                    })
                  }
                  value={voyage.speed ?? ""}
                  unit="kn"
                />

                {!voyageByMap && (
                  <TableIcon
                    icon={faClose}
                    onClick={() => removeVoyageLeg(i)}
                  />
                )}

                {voyageByMap && <span></span>}
              </React.Fragment>
            ))}
            <EditAll onSave={onEditAll} voyageByMap={voyageByMap} />
          </VoyageGrid>
        )}
        {voyageInformation.length > 0 && !editingVoyage && (
          <Flex align="center" gap="default" justify="space-between">
            {!voyageByMap && (
              <IconButton
                icon={faPlus}
                variant="primary"
                onClick={() => addVoyageLeg()}
              >
                {t("actions.newRow")}
              </IconButton>
            )}
            {voyageByMap && !editingVoyage && (
              <IconButton
                icon={faPlus}
                variant="primary"
                onClick={() => setEditingVoyage(true)}
              >
                {t("actions.add")}
              </IconButton>
            )}
            <IconButton
              icon={faClose}
              variant="cancel"
              onClick={clearVoyageLegs}
            >
              {t("actions.clear")}
            </IconButton>
          </Flex>
        )}
      </Section>
    </>
  );
};

const VoyageGrid = styled(Grid)`
  margin-top: ${({ theme }) => theme.spacing.sm};
  margin-bottom: ${({ theme }) => theme.spacing.md};
`;

const Section = styled.div`
  margin-top: ${({ theme }) => theme.spacing.md};
`;

const Cell = styled.div`
  padding: ${({ theme }) => theme.spacing.xs};
  border-top: 1px solid ${({ theme }) => theme.colors.borderGrey};
  border-right: 1px solid ${({ theme }) => theme.colors.borderGrey};
  border-bottom: 1px solid ${({ theme }) => theme.colors.borderGrey};

  &:first-child {
    border-left: 1px solid ${({ theme }) => theme.colors.borderGrey};
  }
`;

const CellLabel = styled.p`
  margin-top: 0;
  margin-bottom: 0;
  font-weight: 600;
  line-height: 1;
`;

export default Voyage;

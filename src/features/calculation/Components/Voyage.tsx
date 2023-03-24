<<<<<<< HEAD
import React from "react"
import styled from "styled-components/macro"
import { VoyageData, VoyageLeg } from "../types/calculationTypes"
import Label from "../../../common/input/Label"
import { Input } from "../../../common/input"
import { Flex, Grid } from "../../../common/containers"
import { useTranslation } from "react-i18next"
import { Header } from "../../../common/text"
import VoyageNoData from "./VoyageNoData"
import { Icon } from "../../../common/components"
import { faClose, faPlus } from "@fortawesome/free-solid-svg-icons"
import { IconButton } from "../../../common/buttons"
=======
import React from "react";
import styled from "styled-components/macro";
import { VoyageData, VoyageLeg } from "../types/calculationTypes";
import Label from "../../../common/input/Label";
import { Input } from "../../../common/input";
import { Flex, Grid } from "../../../common/containers";
import { useTranslation } from "react-i18next";
import { Header } from "../../../common/text";
import VoyageNoData from "./VoyageNoData";
import { Icon } from "../../../common/components";
import { faClose, faPlus } from "@fortawesome/free-solid-svg-icons";
import { IconButton } from "../../../common/buttons";
>>>>>>> 98a01127c02fa129bfe8898b7436014c9cfb325f

interface Props {
  setVoyageInformation: (index: number, leg: Partial<VoyageLeg>) => void
  addVoyageLeg: () => void
  removeVoyageLeg: (index: number) => void
  voyageLegs: Array<Partial<VoyageLeg>>
  voyageSummary: Partial<VoyageData>
  setVoyageSummary: (field: keyof VoyageData, value: number) => void
  editingVoyage: boolean
  setEditingVoyage: (editing: boolean) => void
  clearVoyageLegs: () => void
  voyageByMap: boolean
}

const Voyage: React.FC<Props> = ({
  voyageLegs: voyageInformation = [],
  setVoyageInformation,
  addVoyageLeg,
  removeVoyageLeg,
  voyageSummary,
  setVoyageSummary,
  editingVoyage,
  setEditingVoyage,
  clearVoyageLegs,
  voyageByMap,
}) => {
  const { t } = useTranslation()

  return (
    <>
      <Grid columnsTemplate="1fr 1fr" gap="default">
        <Label
          label={t("calculationInput.atBerthLabel")}
          tooltip={t("calculationInput.atBerthTooltip")}
        >
          <Input
            placeholder={t("calculationInput.inputHours")}
            onChange={e =>
              setVoyageSummary(
                "time_at_berth",
                Math.min(Number.parseFloat(e.target.value), 24 * 365)
              )
            }
            type="number"
            value={voyageSummary.time_at_berth ?? ""}
            unit={t("calculationInput.unitHours")}
          />
        </Label>
        <Label
          label={t("calculationInput.timeAnchoredLabel")}
          tooltip={t("calculationInput.timeAnchoredTooltip")}
        >
          <Input
            placeholder={t("calculationInput.inputHours")}
            onChange={e =>
              setVoyageSummary(
                "time_anchored",
                Math.min(Number.parseFloat(e.target.value), 24 * 365)
              )
            }
            type="number"
            value={voyageSummary.time_anchored ?? ""}
            unit={t("calculationInput.unitHours")}
          />
        </Label>
      </Grid>

      <Section>
        <Header type="h2">{t("calculationInput.routeData")}</Header>
        {voyageInformation.length <= 0 && (
          <VoyageNoData
            onListClick={() => {
              setEditingVoyage(false)
              addVoyageLeg()
            }}
            onMapClick={() => {
              setEditingVoyage(true)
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
                  onChange={e =>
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
                  onChange={e =>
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
                  onChange={e =>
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
                  <StyledIcon
                    icon={faClose}
                    onClick={() => removeVoyageLeg(i)}
                  />
                )}

                {voyageByMap && <span></span>}
              </React.Fragment>
            ))}
          </VoyageGrid>
        )}
        {voyageInformation.length > 0 && !editingVoyage && (
          <Flex align="center" gap="default" justify="space-between">
            {!voyageByMap && (
              <IconButton
                icon={faPlus}
                variant="primary"
                onClick={addVoyageLeg}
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
  )
}

const VoyageGrid = styled(Grid)`
  margin-top: ${({ theme }) => theme.spacing.sm};
  margin-bottom: ${({ theme }) => theme.spacing.md};
`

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
`

const CellLabel = styled.p`
  margin-top: 0;
  margin-bottom: 0;
  font-weight: 600;
  line-height: 1;
`;

const VoyageInput = styled(Input)`
  border-radius: 0;
  outline: none !important;
  border-top: 0;

  &:not(.input-first) {
    border-left: 0;
  }

  &:focus {
    border-bottom-color: ${({ theme }) => theme.colors.primary};
  }

  + span {
    border-radius: 0;
  }
`

const StyledIcon = styled(Icon)`
  margin-left: ${({ theme }) => theme.spacing.xs};
<<<<<<< HEAD
`
=======
`;
>>>>>>> 98a01127c02fa129bfe8898b7436014c9cfb325f

export default Voyage

import React from "react";
import styled from "styled-components/macro";
import { VoyageData, VoyageLeg } from "../types/calculationTypes";
import Label from "../../../common/input/Label";
import { Input } from "../../../common/input";
import { Grid } from "../../../common/containers";
import { useTranslation } from "react-i18next";
import { Header } from "../../../common/text";
import VoyageNoData from "./VoyageNoData";
import { Icon } from "../../../common/components";
import { faClose } from "@fortawesome/free-solid-svg-icons";

interface Props {
  setVoyageInformation: (index: number, leg: Partial<VoyageLeg>) => void;
  addVoyageLeg: () => void;
  removeVoyageLeg: (index: number) => void;
  voyageLegs: Array<Partial<VoyageLeg>>;
  voyageSummary: Partial<VoyageData>;
  setVoyageSummary: (field: keyof VoyageData, value: number) => void;
  editingVoyage: boolean;
  setEditingVoyage: (editing: boolean) => void;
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
}) => {
  const { t } = useTranslation();

  return (
    <Grid columnsTemplate="1fr 1fr" gap="10px">
      <Halfwidth>
        <Label label="Förankrad">
          <Input
            placeholder={t("calculationInput.inputHours")}
            onChange={(e) =>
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
      </Halfwidth>
      <Halfwidth>
        <Label label="Vid kaj">
          <Input
            placeholder={t("calculationInput.inputHours")}
            onChange={(e) =>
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
      </Halfwidth>

      <FullWidth>
        <Header type="h2">{t("calculationInput.routeData")}</Header>
      </FullWidth>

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
      {voyageInformation.length > 0 &&
        voyageInformation.map((voyage, i) => (
          <FullWidth>
            <Grid columnsTemplate="1fr 1fr 1fr 30px" key={i}>
              <Cell>
                <Header type="h3">{t("calculationInput.voyage.length")}</Header>
              </Cell>
              <Cell>
                <Header type="h3">{t("calculationInput.voyage.draft")}</Header>
              </Cell>
              <Cell>
                <Header type="h3">{t("calculationInput.voyage.speed")}</Header>
              </Cell>
              <span></span>

              <VoyageInput
                disabled={editingVoyage}
                type="number"
                onChange={(e) =>
                  setVoyageInformation(i, {
                    ...voyage,
                    length: Number.parseFloat(e.target.value ?? "0") ?? 0,
                  })
                }
                value={voyage.length ?? ""}
                unit="m"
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

              <Icon icon={faClose} onClick={() => removeVoyageLeg(i)} />
            </Grid>
          </FullWidth>
        ))}

      {/* <Table>
        <Header>Längd</Header>
        <Header>Djupg.</Header>
        <Header>Hast.</Header>
        <Header></Header>
        {voyageInformation.map((voyage, i) => (
          <React.Fragment key={i}>
            <Input
              disabled={editingVoyage}
              type="number"
              onChange={(e) =>
                setVoyageInformation(i, {
                  ...voyage,
                  length: Number.parseFloat(e.target.value ?? "0") ?? 0,
                })
              }
              value={voyage.length ?? ""}
              placeholder="nm"
            />
            <Input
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
              placeholder="m"
            />
            <Input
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
              placeholder="kn"
            />
            <IconButton
              disabled={editingVoyage}
              size="small"
              onClick={() => removeVoyageLeg(i)}
            >
              <ClearIcon />
            </IconButton>
          </React.Fragment>
        ))}
      </Table>
      {fabMenu} */}
    </Grid>
  );
};

const Cell = styled.div`
  padding: 2px;
  box-sizing: border-box;
  border: 1px solid ${({ theme }) => theme.colors.borderGrey};
`;

const VoyageInput = styled(Input)`
  outline: none !important;

  &:focus {
    border-bottom: 1px solid ${({ theme }) => theme.colors.primary} !important;
    margin-bottom: -1px;
  }
`;

const Halfwidth = styled.div`
  grid-column-start: span 1;
`;

const FullWidth = styled.div`
  grid-column-start: span 2;
`;

export default Voyage;

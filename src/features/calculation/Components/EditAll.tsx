import React, { useState } from "react";
import styled from "styled-components/macro";
import { Button } from "../../../common/buttons";
import { Input } from "../../../common/input";
import { VoyageLeg } from "../types/calculationTypes";
import { faCheck } from "@fortawesome/free-solid-svg-icons";
import { Icon } from "../../../common/components";
import { useTranslation } from "react-i18next";

type Props = {
  voyageByMap: boolean;
  onSave: (voyageLegData: Partial<VoyageLeg>) => void;
};

const EditAll: React.FC<Props> = ({ voyageByMap, onSave }) => {
  const { t } = useTranslation();
  const [editing, setEditing] = useState(false);
  const [data, setData] = useState<Partial<VoyageLeg>>({});

  const onIconClick = () => {
    const localData = { ...data };
    setEditing(false);
    setData({});
    onSave(localData as VoyageLeg);
  };

  return (
    <>
      {!editing && (
        <EditAllButton
          onClick={() => setEditing((prev) => !prev)}
          variant="primary"
        >
          {t("calculationInput.voyage.editAll")}
        </EditAllButton>
      )}
      {editing && (
        <>
          <VoyageInput
            className="input-first"
            disabled={voyageByMap}
            type="number"
            onChange={(e) =>
              setData((prev) => ({
                ...prev,
                length: Number.parseFloat(e.target.value ?? "0") ?? 0,
              }))
            }
            value={data.length ?? ""}
            unit="nm"
            autoFocus={!voyageByMap}
          />
          <VoyageInput
            type="number"
            onChange={(e) =>
              setData((prev) => ({
                ...prev,
                depth: Math.min(
                  Number.parseFloat(e.target.value ?? "0") ?? 0,
                  25
                ),
              }))
            }
            value={data.depth ?? ""}
            unit="m"
            autoFocus={voyageByMap}
          />
          <VoyageInput
            type="number"
            onChange={(e) =>
              setData((prev) => ({
                ...prev,
                speed: Math.min(
                  Number.parseFloat(e.target.value ?? "0") ?? 0,
                  50
                ),
              }))
            }
            value={data.speed ?? ""}
            unit="kn"
          />
          <TableIcon
            colored
            disabled={[data.depth, data.length, data.speed].every(
              (d) => d == null
            )}
            onClick={onIconClick}
            icon={faCheck}
          />
        </>
      )}
    </>
  );
};

export const VoyageInput = styled(Input)`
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
`;

export const TableIcon = styled(Icon)<{ colored?: boolean }>`
  margin-left: ${({ theme }) => theme.spacing.xs};
  color: ${({ theme, colored }) => (colored ? theme.colors.primary : "")};
`;

const EditAllButton = styled(Button)`
  padding: 8px 4px;
  font-size: 0.8rem;
  grid-column: span 3;
`;

export default EditAll;

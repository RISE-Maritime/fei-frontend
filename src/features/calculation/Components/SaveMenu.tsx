import React, { useEffect, useState } from "react";
import styled from "styled-components/macro";
import { Button } from "../../../common/buttons";
import { Flex, Grid } from "../../../common/containers";
import { Icon, Tooltip } from "../../../common/components";
import Label from "../../../common/input/Label";
import { Input } from "../../../common/input";
import { useTranslation } from "react-i18next";
import { CalculationVessel, VoyageLeg } from "../types/calculationTypes";
import {
  deleteFromLocalStorage,
  getAllFromLocalStorage,
  saveToLocalStorage,
} from "../utils/calculationLocalStorage";
import Popover from "../../../common/components/Popover";
import { faClose, faGear } from "@fortawesome/free-solid-svg-icons";
import { Explanation, Header } from "../../../common/text";

type Props = {
  type: "vessel" | "voyage";
  voyageData?: Array<Partial<VoyageLeg>>;
  vesselData?: Partial<CalculationVessel>;
  storedName?: string;
  onOpen: (name: string) => void;
  onSave: (name: string) => void;
  onDelete: (name: string) => void;
};

const SaveMenu: React.FC<Props> = (props) => {
  const { t } = useTranslation();

  const [name, setName] = useState(props.storedName ?? "");
  const [menuOpen, setMenuOpen] = useState(false);
  const [names, setNames] = useState<string[]>(
    getAllFromLocalStorage(props.type) ?? []
  );

  useEffect(() => {
    if (menuOpen) {
      setName(props.storedName ?? "");
    }
  }, [menuOpen, props.storedName]);

  const onSave = () => {
    if (!name) {
      alert(t("calculationInput.saveNoName"));
      return;
    }

    saveToLocalStorage(
      props.type,
      name,
      props.type === "vessel" ? props.vesselData! : props.voyageData!
    );

    setNames(getAllFromLocalStorage(props.type) ?? []);

    setMenuOpen(false);
    props.onSave(name);
  };

  const onDelete = (name: string) => {
    const newData = deleteFromLocalStorage(props.type, name);
    setNames(newData ?? []);
  };

  const onOpen = (name: string) => {
    setMenuOpen(false);
    props.onOpen(name);
  };

  return (
    <Popover
      open={menuOpen}
      onOpenChange={(open) => setMenuOpen(open)}
      align="end"
      trigger={<Icon icon={faGear} />}
    >
      <Container align="stretch" column gap="sm">
        <Header type="h3">{t("actions.save")}</Header>
        <Label label="Namn">
          <Input value={name} onChange={(e) => setName(e.target.value ?? "")} />
        </Label>
        <StyledButton variant="primary" onClick={onSave}>
          {t("actions.save")}
        </StyledButton>

        <Header type="h3">{t("actions.open")}</Header>
        <SavedList
          names={names}
          onDelete={onDelete}
          onOpen={onOpen}
          type={props.type}
        />
      </Container>
    </Popover>
  );
};

const SavedList: React.FC<{
  type: "vessel" | "voyage";
  onOpen: (name: string) => void;
  onDelete: (name: string) => void;
  names: string[];
}> = (props) => {
  const { t } = useTranslation();

  return (
    <Grid columnsTemplate="1fr 30px" gap="xxs">
      {(props.names?.length ?? 0) === 0 && (
        <Explanation>{t("calculationInput.openExplanation")}</Explanation>
      )}
      {(props.names?.length ?? 0) > 0 &&
        props.names?.map((name) => (
          <React.Fragment key={name}>
            <OpenNameText onClick={() => props.onOpen(name)}>
              {name}
            </OpenNameText>

            <Tooltip tooltip={t("actions.delete")}>
              <Icon icon={faClose} onClick={() => props.onDelete(name)} />
            </Tooltip>
          </React.Fragment>
        ))}
    </Grid>
  );
};

const Container = styled(Flex)`
  width: 280px;
`;

const StyledButton = styled(Button)`
  margin-bottom: ${({ theme }) => theme.spacing.md};
`;

const OpenNameText = styled.span`
  cursor: pointer;
  font-size: 1rem;

  &:hover {
    font-size: 1.02rem;
    text-decoration: underline;
    text-underline-offset: 0.1rem;
    color: ${({ theme }) => theme.colors.primary};
  }
`;

export const LocalSubHeader = styled.span`
  font-size: 0.85rem;
  opacity: 0.6;
  font-family: ${({ theme }) => theme.typography.fontPrimary};
`;

export default SaveMenu;

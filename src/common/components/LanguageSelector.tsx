import React, { memo, useCallback } from "react";
import { useTranslation } from "react-i18next";
import styled from "styled-components/macro";
import * as Select from "@radix-ui/react-select";
import Icon from "./Icon";
import { faLanguage, faCheck } from "@fortawesome/free-solid-svg-icons";

type Props = {
  languages?: Map<string, string>;
};

const DEFAULT_LANGUAGES = new Map<string, string>([
  ["sv-SE", "Svenska"],
  ["en-UK", "English"],
]);

const LanguageSelector: React.FC<Props> = ({
  languages = DEFAULT_LANGUAGES,
}) => {
  const { i18n } = useTranslation();

  const onSelect = useCallback(
    (e: string) => {
      i18n.changeLanguage(e);
    },
    [i18n]
  );

  return (
    <SelectRoot
      value={i18n.language}
      onValueChange={onSelect}
      defaultValue={i18n.language}
    >
      <SelectTrigger aria-label="Language">
        <SelectValue />
        <SelectIcon>
          <Icon size="lg" icon={faLanguage} />
        </SelectIcon>
      </SelectTrigger>
      <SelectPortal>
        <SelectContent>
          <SelectViewPort>
            {Array.from(languages.entries()).map(([key, display]) => (
              <SelectItem key={key} value={key}>
                <SelectItemText>{display}</SelectItemText>
                <SelectItemIndicator>
                  <Icon icon={faCheck} />
                </SelectItemIndicator>
              </SelectItem>
            ))}
          </SelectViewPort>
        </SelectContent>
      </SelectPortal>
    </SelectRoot>
  );
};

const SelectRoot = styled(Select.Root)``;
const SelectTrigger = styled(Select.Trigger)`
  border: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  font-size: 1em;
  gap: 8px;
  background-color: transparent;
  color: inherit;
  cursor: pointer;
`;
const SelectValue = styled(Select.Value)``;
const SelectIcon = styled(Select.Icon)``;
const SelectPortal = styled(Select.Portal)``;
const SelectContent = styled(Select.Content)`
  overflow: hidden;
  background-color: ${({ theme }) => theme.colors.navbarBg};
`;
const SelectViewPort = styled(Select.Viewport)`
  padding: 8px;
`;
const SelectItem = styled(Select.Item)`
  position: relative;
  padding: 4px;
  font-size: 14px;
  line-height: 1;
  display: flex;
  align-items: center;
  padding: 1.25rem;
  user-select: none;
  color: white;
`;
const SelectItemText = styled(Select.ItemText)``;
const SelectItemIndicator = styled(Select.ItemIndicator)``;

export default memo(LanguageSelector);

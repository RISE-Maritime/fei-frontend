import React, { memo, useCallback, useMemo } from "react";
import { useTranslation } from "react-i18next";
import styled from "styled-components";
import i18n from "../../i18n";
import * as Select from "@radix-ui/react-select";
import Icon from "./Icon";
import { faLanguage, faCheck } from "@fortawesome/free-solid-svg-icons";
import { faCircleQuestion } from "@fortawesome/free-regular-svg-icons";

type Props = {
  languages?: Map<string, string>;
};

// const DEFAULT_LANGUAGES: Map<string, string> = new Map({
//   "sv-SE": "Svenska",
//   "en-UK": "English",
// });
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
        <SelectIcon>
          <Icon size="lg" icon={faLanguage} />
        </SelectIcon>
        <SelectValue />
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
  font-family: unset;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;
  padding: 0 15px;
  font-size: 13px;
  line-height: 1;
  height: 35px;
  gap: 5px;
  background-color: ${({ theme }) => theme.colors.navbarBg};
  color: ${({ theme }) => theme.colors.text.bright};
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
  padding: 5px;
`;
const SelectItem = styled(Select.Item)`
  padding: 4px;
  font-size: 13px;
  line-height: 1;
  display: flex;
  align-items: center;
  height: 25px;
  padding: 0 35px 0 25px;
  position: relative;
  user-select: none;
  color: white;
`;
const SelectItemText = styled(Select.ItemText)``;
const SelectItemIndicator = styled(Select.ItemIndicator)``;

export default memo(LanguageSelector);

import React from "react";
import { useTranslation } from "react-i18next";
import styled from "styled-components";
import { faQuestionCircle } from "@fortawesome/free-regular-svg-icons";
import { Dialog, Icon, LanguageSelector } from "../../common/components";
import RiseLogo from "../../common/RiseLogo/RiseLogo";
import { Flex } from "../../common/containers";

type Props = {};

const Header: React.FC<Props> = (props) => {
  const { t } = useTranslation();

  return (
    <StyledHeader>
      <Flex align="center" gap="24px">
        <RiseLogo />
        <HeaderName>{t("general.projectName")}</HeaderName>
      </Flex>
      <Flex align="center" gap="18px">
        <LanguageSelector />

        <Dialog
          trigger={
            <Icon label={t("actions.help")} size="lg" icon={faQuestionCircle} />
          }
        />
      </Flex>
    </StyledHeader>
  );
};

const StyledHeader = styled.nav`
  display: flex;
  align-items: center;
  justify-content: space-between;
  background-color: ${({ theme }) => theme.colors.navbarBg};
  color: ${({ theme }) => theme.colors.text.bright};
  padding: 25px 24px;
  font-family: ${({ theme }) => theme.fontFamilies.headerText};
`;

const HeaderName = styled.h4``;

export default Header;

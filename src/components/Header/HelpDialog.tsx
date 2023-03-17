import React from "react";
import { faQuestionCircle } from "@fortawesome/free-regular-svg-icons";
import { useTranslation } from "react-i18next";
import styled from "styled-components/macro";
import { Dialog, Icon } from "../../common/components";
import RiseLogo from "../../common/RiseLogo/RiseLogo";
import Tabs from "../../common/components/Tabs";
import Button from "../../common/buttons/Button";
import { DialogClose } from "@radix-ui/react-dialog";
import HeaderComponent from "../../common/text/Header";

type Props = {};

const HelpDialog: React.FC<Props> = (props) => {
  const { t } = useTranslation();

  const closedHelpDialogBefore = localStorage.getItem("help") != null;

  return (
    <Dialog
      defaultOpen={!closedHelpDialogBefore}
      trigger={
        <Icon
          label={t("actions.help")}
          size="lg"
          icon={faQuestionCircle}
        />
      }
      logo={<RiseLogo color="black" size="xl" />}
      onOpenChange={() => localStorage.setItem("help", "y")}
    >
      <Tabs
        initialTab={0}
        headers={[
          t("helpDialog.gettingStarted.tabName"),
          t("helpDialog.disclaimer.tabName"),
          t("helpDialog.contact.tabName"),
        ]}
      >
        <TabContentContainer>
          <HeaderComponent type="h2">{t("helpDialog.gettingStarted.title")}</HeaderComponent>
          <p>{t("helpDialog.gettingStarted.intro")}</p>
          <ul>
            <li>{t("helpDialog.gettingStarted.introItem1")}</li>
            <li>{t("helpDialog.gettingStarted.introItem2")}</li>
            <li>{t("helpDialog.gettingStarted.introItem3")}</li>
            <li>{t("helpDialog.gettingStarted.introItem4")}</li>
          </ul>
          <p>{t("helpDialog.gettingStarted.purpose")}</p>
          <ol>
            <li>{t("helpDialog.gettingStarted.purposeItem1")}</li>
            <li>{t("helpDialog.gettingStarted.purposeItem2")}</li>
            <li>{t("helpDialog.gettingStarted.purposeItem3")}</li>
          </ol>
          <p>{t("helpDialog.gettingStarted.body")}</p>
          <p>{t("helpDialog.gettingStarted.sign")}</p>
          <DialogClose asChild>
            <StyledButton variant="primary">{t("actions.start")}</StyledButton>
          </DialogClose>
        </TabContentContainer>
        <TabContentContainer>
          <p>{t("helpDialog.disclaimer.paragraph1")}</p>
          <p>{t("helpDialog.disclaimer.paragraph2")}</p>
          <p>{t("helpDialog.disclaimer.paragraph3")}</p>
          <p>{t("helpDialog.disclaimer.paragraph4")}</p>
          <p>{t("helpDialog.disclaimer.paragraph5")}</p>
          <p>{t("helpDialog.disclaimer.paragraph6")}</p>
        </TabContentContainer>
        <TabContentContainer>
        <p>{t("helpDialog.contact.body")}</p>
        </TabContentContainer>
      </Tabs>
    </Dialog>
  );
};

const StyledButton = styled(Button)`
  margin-top: ${({ theme }) => theme.spacing.default};
`;

const TabContentContainer = styled.div`
  margin-top: ${({ theme }) => theme.spacing.md};
  line-height: ${({ theme }) => theme.text.primary.lineHeight};
`;

export default HelpDialog;

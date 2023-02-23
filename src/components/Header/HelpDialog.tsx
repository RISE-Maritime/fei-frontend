import React, { useState } from "react";
import { faQuestionCircle } from "@fortawesome/free-regular-svg-icons";
import { useTranslation } from "react-i18next";
import styled from "styled-components/macro";
import { Dialog, Icon } from "../../common/components";
import RiseLogo from "../../common/RiseLogo/RiseLogo";
import Tabs from "../../common/components/Tabs";
import Button from "../../common/buttons/Button";
import { DialogClose } from "@radix-ui/react-dialog";

type Props = {};

const HelpDialog: React.FC<Props> = (props) => {
  const { t } = useTranslation();

  const closedHelpDialogBefore = localStorage.getItem("help") != null;

  return (
    <Dialog
      defaultOpen={!closedHelpDialogBefore}
      trigger={
        <StyledIcon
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
          t("helpDialog.gettingStarted"),
          t("helpDialog.disclaimer"),
          t("helpDialog.contact"),
        ]}
      >
        <TabContentContainer>
          <div>
            GETTING STARTED Maecenas sed diam eget risus varius blandit sit amet
            non magna. Donec ullamcorper nulla non metus auctor fringilla. Cras
            justo odio, dapibus ac facilisis in, egestas eget quam. Vivamus
            sagittis lacus vel augue laoreet rutrum faucibus dolor auctor. Morbi
            leo risus, porta ac consectetur ac, vestibulum at eros. Cras justo
            odio, dapibus ac facilisis in, egestas eget quam. Nullam id dolor id
            nibh ultricies vehicula ut id elit. Nullam id dolor id nibh
            ultricies vehicula ut id elit. Maecenas faucibus mollis interdum.
            Etiam porta sem malesuada magna mollis euismod. Cum sociis natoque
            penatibus et magnis dis parturient montes, nascetur ridiculus mus.
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec sed
            odio dui. Praesent commodo cursus magna, vel scelerisque nisl
            consectetur et. Sed posuere consectetur est at lobortis. Maecenas
            sed diam eget risus varius blandit sit amet non magna. Vivamus
            sagittis lacus vel augue laoreet rutrum faucibus dolor auctor.
            Nullam quis risus eget urna mollis ornare vel eu leo.
          </div>
          <DialogClose asChild>
            <StyledButton variant="primary">{t("actions.start")}</StyledButton>
          </DialogClose>
        </TabContentContainer>
        <TabContentContainer>
          DISCLAIMER Maecenas sed diam eget risus varius blandit sit amet non
          magna. Donec ullamcorper nulla non metus auctor fringilla. Cras justo
          odio, dapibus ac facilisis in, egestas eget quam. Vivamus sagittis
          lacus vel augue laoreet rutrum faucibus dolor auctor. Morbi leo risus,
          porta ac consectetur ac, vestibulum at eros. Cras justo odio, dapibus
          ac facilisis in, egestas eget quam. Nullam id dolor id nibh ultricies
          vehicula ut id elit. Nullam id dolor id nibh ultricies vehicula ut id
          elit. Maecenas faucibus mollis interdum. Etiam porta sem malesuada
          magna mollis euismod. Cum sociis natoque penatibus et magnis dis
          parturient montes, nascetur ridiculus mus. Lorem ipsum dolor sit amet,
          consectetur adipiscing elit. Donec sed odio dui. Praesent commodo
          cursus magna, vel scelerisque nisl consectetur et. Sed posuere
          consectetur est at lobortis. Maecenas sed diam eget risus varius
          blandit sit amet non magna. Vivamus sagittis lacus vel augue laoreet
          rutrum faucibus dolor auctor. Nullam quis risus eget urna mollis
          ornare vel eu leo.
        </TabContentContainer>
        <TabContentContainer>
          CONTACT Maecenas sed diam eget risus varius blandit sit amet non
          magna. Donec ullamcorper nulla non metus auctor fringilla. Cras justo
          odio, dapibus ac facilisis in, egestas eget quam. Vivamus sagittis
          lacus vel augue laoreet rutrum faucibus dolor auctor. Morbi leo risus,
          porta ac consectetur ac, vestibulum at eros. Cras justo odio, dapibus
          ac facilisis in, egestas eget quam. Nullam id dolor id nibh ultricies
          vehicula ut id elit. Nullam id dolor id nibh ultricies vehicula ut id
          elit. Maecenas faucibus mollis interdum. Etiam porta sem malesuada
          magna mollis euismod. Cum sociis natoque penatibus et magnis dis
          parturient montes, nascetur ridiculus mus. Lorem ipsum dolor sit amet,
          consectetur adipiscing elit. Donec sed odio dui. Praesent commodo
          cursus magna, vel scelerisque nisl consectetur et. Sed posuere
          consectetur est at lobortis. Maecenas sed diam eget risus varius
          blandit sit amet non magna. Vivamus sagittis lacus vel augue laoreet
          rutrum faucibus dolor auctor. Nullam quis risus eget urna mollis
          ornare vel eu leo.
        </TabContentContainer>
      </Tabs>
    </Dialog>
  );
};

const StyledButton = styled(Button)`
  margin-top: ${({ theme }) => theme.spacing.md};
`;
const StyledIcon = styled(Icon)`
  font-family: Lato;
`;
const TabContentContainer = styled.div``;
export default HelpDialog;

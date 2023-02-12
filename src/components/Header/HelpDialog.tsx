import React from "react";
import { faQuestionCircle } from "@fortawesome/free-regular-svg-icons";
import { useTranslation } from "react-i18next";
import styled from "styled-components";
import { Dialog, Icon } from "../../common/components";
import { Flex } from "../../common/containers";
import RiseLogo from "../../common/RiseLogo/RiseLogo";

type Props = {};

const HelpDialog: React.FC<Props> = (props) => {
  const { t } = useTranslation();
  return (
    <Dialog
      title="Välkommen till.."
      trigger={
        <Icon label={t("actions.help")} size="lg" icon={faQuestionCircle} />
      }
      logo={<RiseLogo color="black" size="xl" />}
    >
      <div style={{ maxWidth: "900px" }}>
        Instructions Welcome Maecenas sed diam eget risus varius blandit sit
        amet non magna. Donec ullamcorper nulla non metus auctor fringilla. Cras
        justo odio, dapibus ac facilisis in, egestas eget quam. Vivamus sagittis
        lacus vel augue laoreet rutrum faucibus dolor auctor. Morbi leo risus,
        porta ac consectetur ac, vestibulum at eros. Cras justo odio, dapibus ac
        facilisis in, egestas eget quam. Nullam id dolor id nibh ultricies
        vehicula ut id elit. Nullam id dolor id nibh ultricies vehicula ut id
        elit. Maecenas faucibus mollis interdum. Etiam porta sem malesuada magna
        mollis euismod. Cum sociis natoque penatibus et magnis dis parturient
        montes, nascetur ridiculus mus. Lorem ipsum dolor sit amet, consectetur
        adipiscing elit. Donec sed odio dui. Praesent commodo cursus magna, vel
        scelerisque nisl consectetur et. Sed posuere consectetur est at
        lobortis. Maecenas sed diam eget risus varius blandit sit amet non
        magna. Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor
        auctor. Nullam quis risus eget urna mollis ornare vel eu leo.
      </div>
      <StartButton>Start</StartButton>
      <StyledFlex justify="space-between" align="center">
        {["Getting started", "Disclaimer", "Contant"].map((text) => (
          <button>{text}</button>
        ))}
      </StyledFlex>
    </Dialog>
  );
};

const StartButton = styled.button``;
const StyledFlex = styled(Flex)`
  width: 50%;
`;

export default HelpDialog;

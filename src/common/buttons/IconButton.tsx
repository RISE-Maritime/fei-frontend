import React from "react";
import { FontAwesomeIconProps } from "@fortawesome/react-fontawesome";
import { Icon } from "../components";
import Button, { ButtonProps } from "./Button";
import { Flex } from "../containers";

type Props = ButtonProps & {
  icon: FontAwesomeIconProps["icon"];
  iconPosition?: "start" | "end";
};

const IconButton: React.FC<Props> = ({
  icon,
  iconPosition = "start",
  children,
  ...buttonProps
}) => {
  return (
    <Button {...buttonProps}>
      <Flex gap="8px" align="center" reverse={iconPosition === "end"}>
        <Icon icon={icon} />
        {children}
      </Flex>
    </Button>
  );
};

export default IconButton;

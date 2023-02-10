import React from "react";
import { ReactComponent as LogoWhite } from "./RISE_WHITE.svg";
import { ReactComponent as LogoBlack } from "./RISE_BLACK.svg";

type Props = {
  color?: "white" | "black";
};

const RiseLogo: React.FC<Props> = ({ color = "white" }) => {
  const props = {
    width: 32,
    height: 42,
    viewBox: "0 0 502 643",
  };
  const Comp =
    color === "white" ? <LogoWhite {...props} /> : <LogoBlack {...props} />;
  return Comp;
};

export default RiseLogo;

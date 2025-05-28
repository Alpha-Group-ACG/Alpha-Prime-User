import React from "react";
import { dotSpinner } from "ldrs";

dotSpinner.register();

const Spinner = ({ color = "white" }) => {
  return <l-dot-spinner size="30" speed="0.9" color={color}></l-dot-spinner>;
};

export default Spinner;

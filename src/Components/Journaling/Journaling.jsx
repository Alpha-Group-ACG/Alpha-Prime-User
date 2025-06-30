import "./Journaling.scss";
import { Flex } from "antd";
import JournalingTable from "./JournalingTable/JournalingTable";
import BorderButton from "../../ReusableComponents/Button/BorderButton/BorderButton";
import { ReactComponent as AddIcon } from "../../Assets/Icons/AddIcon.svg";
import { ReactComponent as WhiteIcon } from "../../Assets/Icons/whiteAddIcon.svg";
import { useTheme } from "../../Context/ThemeContext";
import LoaderOverlay from "../../ReusableComponents/LoaderOverlay/LoaderOverlay";
import { useState } from "react";

const Journaling = () => {
  const { darkMode } = useTheme();
  const isDark = darkMode === "dark-mode";
  const [isLoading, setIsLoading] = useState(true);

  return (
    <Flex className="journaling-main-container">
      <LoaderOverlay isLoading={isLoading} />
      {/* <Flex className="journaling-table"> */}
      <JournalingTable isLoading={isLoading}  setIsLoading={setIsLoading}/>
      {/* </Flex> */}
    </Flex>
  );
};

export default Journaling;

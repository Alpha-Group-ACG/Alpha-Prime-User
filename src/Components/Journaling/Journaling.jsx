import "./Journaling.scss";
import { Flex } from "antd";
import JournalingTable from "./JournalingTable/JournalingTable";
import BorderButton from "../../ReusableComponents/Button/BorderButton/BorderButton";
import { ReactComponent as AddIcon } from "../../Assets/Icons/AddIcon.svg";
import { ReactComponent as WhiteIcon } from "../../Assets/Icons/whiteAddIcon.svg";
import { useTheme } from "../../Context/ThemeContext";

const Journaling = () => {
  const { darkTheme } = useTheme(); // ✅ fix here
  const isDark = darkTheme;

  return (
    <Flex className="journaling-main-container">
      {/* <Flex className="journaling-table"> */}
      <JournalingTable />
      {/* </Flex> */}
    </Flex>
  );
};

export default Journaling;

import { Flex } from "antd";
import "./GeneralStatistics.scss";
import BorderButton from "../../../ReusableComponents/Button/BorderButton/BorderButton";
import { useTheme } from "../../../Context/ThemeContext";
import { ReactComponent as AddIcon } from "../../../Assets/Icons/AddIcon.svg";
import { ReactComponent as WhiteIcon } from "../../../Assets/Icons/whiteAddIcon.svg";
import GSFilterButton from "./GSFilterButton/GSFilterButton";
import SegmentedControl from "../../../ReusableComponents/SegmentedControl/SegmentedControl";
import CurveGraph from "../../../ReusableComponents/Graph/CurveGraph/CurveGraph";
import StatisticsData from "./StatisticsData/StatisticsData";
import { useEffect, useState } from "react";
import AddTradeModal from "../../../ReusableComponents/TradingObjectiveChart/Modal/AddTradeModal/AddTradeModal";
import { getAccountAnalysis } from "../../../utils/apis/accountAnalysis";
import { useSelector } from "react-redux";

const dummySeries = [
  {
    name: "Balance Curve",
    data: [
      0, // 0
      -600, // sharp dip
      -400,
      -100,
      200,
      500,
      700,
      600, // small dip
      800,
      1000,
      1100,
      1200, // peak
    ],
  },
];

const dummyCategories = [
  "0",
  "3",
  "6",
  "9",
  "12",
  "15",
  "18",
  "21",
  "24",
  "27",
  "30",
  "33",
];

const dummySeries2 = [
  {
    name: "Average profit / Average loss",
    data: [
      300, // Day 0
      400, // Small rise
      350, // Small dip
      370, // Slight recover
      390, // Flat-ish
      420,
      450,
      800, // Sharp rise around mid
      850,
      860,
      855, // Flat top
      850,
    ],
  },
];

const dummyCategories2 = [
  "0",
  "3",
  "6",
  "9",
  "12",
  "15",
  "18",
  "21",
  "24",
  "27",
  "30",
  "33",
];

const GeneralStatistics = () => {
  const { darkMode } = useTheme();
  const isDark = darkMode === "dark-mode";

  const [modalOpen, setModalOpen] = useState(false);
  const [modalKey, setModalKey] = useState(0);

  const { idToken } = useSelector((state) => state.auth);
  const [AccountAnalysis, setAccountAnalysis] = useState({
    results: [],
    count: 0,
  });
  const [isLoading, setIsLoading] = useState(false);

  const fetchAccountAnalysis = async () => {
    try {
      setIsLoading(true);
      const userData = await getAccountAnalysis(idToken, "292652");
      setAccountAnalysis(userData);
      console.log(userData, "acount analysis");
    } catch (error) {
      console.error("Error fetching account analysis", error);
      setAccountAnalysis({ results: [], count: 0 });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAccountAnalysis();
  }, []);

  return (
    <Flex className="general-statistics-container">
      <Flex className="gs-header-container bb-generic">
        <p className="header-txt">Trading Activity</p>
        <Flex className="gs-header-btn">
          {/* <BorderButton
            text="Add Trade"
            controlHeight={44}
            leftIcon={isDark ? <WhiteIcon /> : <AddIcon />}
          /> */}

          <BorderButton
            text="Add Trade"
            controlHeight={44}
            leftIcon={isDark ? <WhiteIcon /> : <AddIcon />}
            onClick={() => {
              setModalKey((prev) => prev + 1); // This will force the modal to remount
              setModalOpen(true); // This will open the modal
            }}
          />
          <GSFilterButton />
        </Flex>
      </Flex>

      <Flex className="gs-table-container">
        <Flex className="balance-table bb-generic">
          <Flex className="balance-header">
            <h1 className="gs-container-label">Balance Curve</h1>
            <SegmentedControl
              options={["Balance", "No. of Trades"]}
              defaultValue="Balance"
              innerWidth="91"
              // onChange={handleSegmentChange}
              // borderRadiusSM={6}
              newClassName="round"
              className="gs-segmented"
            />
          </Flex>
          <CurveGraph
            series={dummySeries}
            categories={dummyCategories}
            graphType="Balance"
            barType="area"
          />
        </Flex>
        <Flex className="balance-table bb-generic">
          <Flex className="balance-header">
            <h1 className="gs-container-label">
              Average profit / Average loss
            </h1>
            <SegmentedControl
              options={["Win", "Loss"]}
              defaultValue="Win"
              // innerWidth="91"
              // onChange={handleSegmentChange}
              // borderRadiusSM={6}
              newClassName="round"
              className="gs-segmented"
            />
          </Flex>
          <CurveGraph
            series={dummySeries2}
            categories={dummyCategories2}
            graphType="Win/Loss"
            barType="area"
          />
        </Flex>
      </Flex>

      <StatisticsData />

      <AddTradeModal
        // key={modalKey}
        open={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </Flex>
  );
};

export default GeneralStatistics;

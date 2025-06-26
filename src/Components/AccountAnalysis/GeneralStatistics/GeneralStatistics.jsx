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
import moment from "moment";

const GeneralStatistics = ({ accountAnalysis, accountMetrics }) => {
  const { darkMode } = useTheme();
  const isDark = darkMode === "dark-mode";

  const [modalOpen, setModalOpen] = useState(false);
  const [modalKey, setModalKey] = useState(0);

  const [balanceSegment, setBalanceSegment] = useState(() => {
    return localStorage.getItem("gs_balance_segment") || "Balance";
  });

  const [winLossSegment, setWinLossSegment] = useState(() => {
    return localStorage.getItem("gs_win_loss_segment") || "Win";
  });

  // Map balanceCurve data for CurveGraph
  const balanceSeries = [
    {
      name: balanceSegment,
      data:
        balanceSegment === "Balance"
          ? accountAnalysis?.balance_curve?.balance
          : accountAnalysis?.balance_curve?.no_of_trades,
    },
  ];
  // const balanceCategories = accountAnalysis?.balance_curve?.date;
  const balanceCategories = accountAnalysis?.balance_curve?.date?.map((d) =>
    moment(d).format("DD MMM YYYY")
  );

  // Map avg_profit_loss_curve data for CurveGraph
  const avgProfitLossSeries = [
    {
      name: winLossSegment === "Win" ? "Average Profit" : "Average Loss",
      data:
        winLossSegment === "Win"
          ? accountAnalysis?.avg_profit_loss_curve?.avg_profit
          : accountAnalysis?.avg_profit_loss_curve?.avg_loss,
    },
  ];
  const avgProfitLossCategories = accountAnalysis?.avg_profit_loss_curve?.date;

  return (
    <Flex className="general-statistics-container">
      <Flex className="gs-header-container bb-generic">
        <p className="header-txt">Trading Activity</p>
        <Flex className="gs-header-btn">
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
              value={balanceSegment}
              onChange={(val) => {
                setBalanceSegment(val);
                localStorage.setItem("gs_balance_segment", val);
              }}
              innerWidth="91"
              newClassName="round"
              className="gs-segmented"
            />
          </Flex>
          <CurveGraph
            series={balanceSeries}
            categories={balanceCategories}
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
              value={winLossSegment}
              onChange={(val) => {
                setWinLossSegment(val);
                localStorage.setItem("gs_win_loss_segment", val);
              }}
              newClassName="round"
              className="gs-segmented"
            />
          </Flex>
          <CurveGraph
            series={avgProfitLossSeries}
            categories={avgProfitLossCategories}
            graphType="Win/Loss"
            barType="area"
          />
        </Flex>
      </Flex>

      <StatisticsData
        accountAnalysis={accountAnalysis}
        accountMetrics={accountMetrics}
      />

      <AddTradeModal
        // key={modalKey}
        open={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </Flex>
  );
};

export default GeneralStatistics;

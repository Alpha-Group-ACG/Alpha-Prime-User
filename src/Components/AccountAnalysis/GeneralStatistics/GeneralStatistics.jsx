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

const GeneralStatistics = ({ accountAnalysis, accountMetrics }) => {
  const { darkMode } = useTheme();
  const isDark = darkMode === "dark-mode";
  console.log(accountMetrics, "accountAnalysis");

  const [modalOpen, setModalOpen] = useState(false);
  const [modalKey, setModalKey] = useState(0);
  console.log(accountAnalysis, "accountAnalysisaccountAnalysis");

  const balanceCurve = {
    no_of_trades: [12, 0, 0],
    balance: [50000, 50215.92, 51000.92],
    date: [
      "2025-06-04 08:01:33.933433",
      "2025-06-05 09:35:02.786086",
      "2025-06-24 13:08:31.908577",
    ],
  };
  const avg_profit_loss_curve = {
    avg_profit: [12.5],
    avg_loss: [-12.5],
    no_of_trades: [12],
    date: ["2025-06-04"],
  };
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
          ? balanceCurve.balance
          : balanceCurve.no_of_trades,
    },
  ];
  const balanceCategories = balanceCurve.date;

  // Map avg_profit_loss_curve data for CurveGraph
  const avgProfitLossSeries = [
    {
      name: winLossSegment === "Win" ? "Average Profit" : "Average Loss",
      data:
        winLossSegment === "Win"
          ? avg_profit_loss_curve.avg_profit
          : avg_profit_loss_curve.avg_loss,
    },
  ];
  const avgProfitLossCategories = avg_profit_loss_curve.date;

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

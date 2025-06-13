import CustomTable from "../../../ReusableComponents/CustomTable/CustomTable";
import "./TradingHistoryTable.scss";
import { Flex } from "antd";
import { useTheme } from "../../../Context/ThemeContext";
import MiniGraph from "../../../ReusableComponents/Graph/MiniGraph/MiniGraph";
import { ReactComponent as DownIcon } from "../../../Assets/Icons/DownArrow.svg";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { getAccountMetrics } from "../../../utils/apis/metrics";

const TradingHistoryTable = () => {
  const actions = ["Buy", "Sell"];
  const symbols = ["EUR/USD", "USD/JPY", "GBP/USD"];
  const sampleData = [80, 60, 40, 50, 55, 30];
  const { darkMode } = useTheme();
  const isDark = darkMode === "dark-mode";
  const { idToken } = useSelector((state) => state.auth);
  const [isLoading, setIsLoading] = useState(false);

  const [accountMetrics, setAccountMetrics] = useState({
    results: [],
    count: 0,
  });

  const fetchAccountMetrics = async () => {
    try {
      setIsLoading(true);
      const userData = await getAccountMetrics(idToken, "292652");
      setAccountMetrics(userData);
      console.log(
        userData?.data?.data?.account_metrics?.trade_history,
        "acountmetrics metrics"
      );
    } catch (error) {
      console.error("Error fetching account metrics", error);
      setAccountMetrics({ results: [], count: 0 });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAccountMetrics();
  }, []);

  const columns = [
    {
      title: "Id",
      dataIndex: "account_id",
      key: "account_id",
      width: 125,
      render: (account_id, row) => {
        return (
          <Flex className="id-trade-history" vertical>
            <p>{account_id}</p>
          </Flex>
        );
      },
    },
    {
      title: "Open Time",
      dataIndex: "openTime",
      key: "openTime",
      width: 110,
      render: (openTime) => {
        if (!openTime) return <p>--</p>;
        const [open, time] = openTime.split(" ");
        return (
          <div>
            <p>{open}</p>
            <p>{time}</p>
          </div>
        );
      },
    },
    {
      title: "Close Time",
      dataIndex: "closeTime",
      key: "closeTime",
      width: 110,
      render: (closeTime) => {
        if (!closeTime) return <p>--</p>;
        const [close, time] = closeTime.split(" ");
        return (
          <div>
            <p>{close}</p>
            <p>{time}</p>
          </div>
        );
      },
    },
    {
      title: (
        <div className="icon">
          Symbol <DownIcon />
        </div>
      ),
      dataIndex: "symbol",
      key: "symbol",
      width: 110,
    },
    {
      title: (
        <div className="icon">
          Action <DownIcon />
        </div>
      ),
      dataIndex: "action",
      key: "action",
      width: 110,
      render: (action) => (
        <span style={{ color: action === "Buy" ? "#39912F" : "#CB2F2E" }}>
          {action}
        </span>
      ),
    },
    {
      title: (
        <div className="icon">
          Lots <DownIcon />
        </div>
      ),
      dataIndex: "lots",
      key: "lots",
      width: 110,
    },
    { title: "SL(pips)", dataIndex: "sl", key: "sl", width: 120 },
    { title: "TP(pips)", dataIndex: "tp", key: "tp", width: 120 },
    {
      title: "Open Price",
      dataIndex: "openPrice",
      key: "openPrice",
      width: 130,
    },
    {
      title: "Close Price",
      dataIndex: "closePrice",
      key: "closePrice",
      width: 130,
    },
    {
      title: "Pips",
      dataIndex: "pips",
      key: "pips",
      width: 110,
      render: (pips) => (
        <span style={{ color: parseFloat(pips) < 0 ? "#CB2F2E" : "#39912F" }}>
          {pips}
        </span>
      ),
    },
    {
      title: "Profit",
      dataIndex: "profit",
      key: "profit",
      width: 110,
      render: (profit) => (
        <span style={{ color: parseFloat(profit) < 0 ? "#CB2F2E" : "#39912F" }}>
          {profit}
        </span>
      ),
    },
    {
      title: "Duration",
      dataIndex: "duration",
      key: "duration",
      width: 120,
    },
    {
      title: "Gain",
      dataIndex: "gain",
      key: "gain",
      width: 110,
      render: (gain) => (
        <span style={{ color: parseFloat(gain) < 0 ? "#CB2F2E" : "#39912F" }}>
          {gain}
        </span>
      ),
    },
    {
      title: "Graph",
      dataIndex: "graph",
      key: "graph",
      width: 110,
      render: () => <MiniGraph data={sampleData} />,
    },
  ];

  return (
    <Flex className="tradinghistory-table-container">
      <CustomTable
        columns={columns}
        data={accountMetrics?.data?.data?.account_metrics?.trade_history}
        totalItems={accountMetrics.length}
        serverSide={false}
        pageSize={10}
        CurrentPageNo={1}
        setPageSize={() => {}}
        triggerChange={() => {}}
        rowId="key"
        showTotalRow={false}
      />
    </Flex>
  );
};

export default TradingHistoryTable;

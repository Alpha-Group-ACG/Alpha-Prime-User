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

  const data = Array.from({ length: 50 }, (_, i) => {
    const action = actions[Math.floor(Math.random() * actions.length)];
    const symbol = symbols[Math.floor(Math.random() * symbols.length)];
    const openTime = "02/07/2024 04:07:43";
    const closeTime = "02/07/2024 04:07:43";
    const lots = "0.16";
    const sl = "1.24";
    const tp = "1.18";
    const openPrice = "1.862.08";
    const closePrice = `${Math.floor(Math.random() * 10)}/${Math.floor(
      Math.random() * 10
    )}/${Math.floor(Math.random() * 30)}`;
    const pips = "-3.651";
    const profit = "-3.651";
    const duration = `${Math.floor(Math.random() * 3) + 1}D`;
    const gain = "-0.10%";

    return {
      key: i + 1,
      id: 67592488 + i,
      openTime,
      closeTime,
      symbol,
      action,
      lots,
      sl,
      tp,
      openPrice,
      closePrice,
      pips,
      profit,
      duration,
      gain,
    };
  });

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
        totalItems={data.length}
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

import CustomTable from "../../../ReusableComponents/CustomTable/CustomTable";
import "./TradingHistoryTable.scss";
import { Flex, Spin } from "antd";
import MiniGraph from "../../../ReusableComponents/Graph/MiniGraph/MiniGraph";
import { ReactComponent as DownIcon } from "../../../Assets/Icons/DownArrow.svg";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getAccountMetrics } from "../../../utils/apis/metrics";
import {
  fetchAccountMetrics,
  selectAccountMetrics,
  selectAccountMetricsBusy,
} from "../../../utils/redux/reducers/accountMetricsSlice";

const TradingHistoryTable = () => {
  const sampleData = [80, 60, 40, 50, 55, 30];
  const { idToken } = useSelector((state) => state.auth);
  const metrics = useSelector(selectAccountMetrics);
  const loading = useSelector(selectAccountMetricsBusy);
  const [isLoading, setIsLoading] = useState(loading || false);

  // const [accountMetrics, setAccountMetrics] = useState({
  //     results: {},
  //     count: 0,
  // });
  const dispatch = useDispatch();
  const accountMetrics = metrics?.account_metrics || {
    results: {},
    count: 0,
  };

  useEffect(() => {
    if (idToken && !metrics) {
      dispatch(fetchAccountMetrics({ idToken, id: "292652" }));
      console.log("Matric data is 123: ", metrics?.account_metrics);
    }
  }, [dispatch, idToken, metrics]);

  //   const fetchAccountMetrics = async () => {
  //     try {
  //       setIsLoading(true);
  //       const userData = await getAccountMetrics(idToken, "292652");
  //       setAccountMetrics(userData?.data?.data?.account_metrics);
  //     } catch (error) {
  //       console.error("Error fetching account metrics", error);
  //       setAccountMetrics({ results: {}, count: 0 });
  //     } finally {
  //       setIsLoading(false);
  //     }
  //   };

  //   useEffect(() => {
  //     fetchAccountMetrics();
  //   }, [idToken]);

  const columns = [
    {
      title: "Id",
      dataIndex: "account_id",
      key: "account_id",
      width: 125,
      render: (account_id) => (
        <Flex className="id-trade-history" vertical>
          <p>{account_id}</p>
        </Flex>
      ),
    },
    {
      title: "Open Time",
      dataIndex: "open_time",
      key: "open_time",
      width: 140,
      render: (openTime) => {
        if (!openTime) return <p>--</p>;
        const [date, time] = openTime.split("T");
        return (
          <div>
            <p>{date}</p>
            <p>{time?.slice(0, 8)}</p>
          </div>
        );
      },
    },
    {
      title: "Close Time",
      dataIndex: "close_time",
      key: "close_time",
      width: 140,
      render: (closeTime) => {
        if (!closeTime) return <p>--</p>;
        const [date, time] = closeTime.split("T");
        return (
          <div>
            <p>{date}</p>
            <p>{time?.slice(0, 8)}</p>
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
      dataIndex: "out_action",
      key: "out_action",
      width: 110,
      render: (action) => (
        <span style={{ color: action === "BUY" ? "#39912F" : "#CB2F2E" }}>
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
      dataIndex: "volume",
      key: "volume",
      width: 110,
    },
    {
      title: "SL(pips)",
      dataIndex: "sl",
      key: "sl",
      width: 120,
      render: (sl) => sl ?? "NA",
    },
    {
      title: "TP(pips)",
      dataIndex: "tp",
      key: "tp",
      width: 120,
      render: (tp) => tp ?? "NA",
    },
    {
      title: "Open Price",
      dataIndex: "open_price",
      key: "open_price",
      width: 130,
    },
    {
      title: "Close Price",
      dataIndex: "close_price",
      key: "close_price",
      width: 130,
    },
    {
      title: "Pips",
      dataIndex: "pips",
      key: "pips",
      width: 110,
      render: (_, row) => {
        const pips = (row.close_price - row.open_price).toFixed(2);
        return (
          <span style={{ color: parseFloat(pips) < 0 ? "#CB2F2E" : "#39912F" }}>
            {pips}
          </span>
        );
      },
    },
    {
      title: "Profit",
      dataIndex: "pnl",
      key: "pnl",
      width: 110,
      render: (pnl) => (
        <span style={{ color: parseFloat(pnl) < 0 ? "#CB2F2E" : "#39912F" }}>
          {pnl}
        </span>
      ),
    },
    {
      title: "Duration",
      dataIndex: "trade_duration",
      key: "trade_duration",
      width: 120,
    },
    {
      title: "Gain",
      dataIndex: "pnl",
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
    <Spin spinning={isLoading}>
      <Flex className="tradinghistory-table-container">
        <CustomTable
          columns={columns}
          data={accountMetrics?.trade_history}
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
    </Spin>
  );
};

export default TradingHistoryTable;

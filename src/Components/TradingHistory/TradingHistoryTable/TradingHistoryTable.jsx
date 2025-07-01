import CustomTable from "../../../ReusableComponents/CustomTable/CustomTable";
import MiniGraph from "../../../ReusableComponents/Graph/MiniGraph/MiniGraph";
import { ReactComponent as DownIcon } from "../../../Assets/Icons/DownArrow.svg";
import { FormatUSD } from "../../../utils/helpers/string";
import "./TradingHistoryTable.scss";
import { Flex, Spin } from "antd";
import moment from "moment";

const TradingHistoryTable = ({ trading_history }) => {
  const sampleData = [80, 60, 40, 50, 55, 30];

  const columns = [
    {
      title: "Id",
      dataIndex: "account_id",
      key: "account_id",
      width: 158.625,
      render: (id) => id ?? "N/A",
    },
    {
      title: "Open Time",
      dataIndex: "open_time",
      key: "open_time",
      width: 158.625,
      render: (time) =>
        time ? (
          <>
            <div>{moment(time).format("DD MMM YYYY")}</div>
            <div>{moment(time).format("HH:mm:ss")}</div>
          </>
        ) : (
          "N/A"
        ),
    },
    {
      title: "Close Time",
      dataIndex: "close_time",
      key: "close_time",
      width: 158.625,
      render: (time) =>
        time ? (
          <>
            <div>{moment(time).format("DD MMM YYYY")}</div>
            <div>{moment(time).format("HH:mm:ss")}</div>
          </>
        ) : (
          "N/A"
        ),
    },
    {
      title: (
        <div className="icon">
          Symbol
          <DownIcon />
        </div>
      ),
      dataIndex: "symbol",
      key: "symbol",
      width: 150,
    },
    {
      title: (
        <div className="icon">
          Action <DownIcon />
        </div>
      ),
      dataIndex: "in_action",
      key: "in_action",
      width: 150,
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
      render: (val) => FormatUSD(val),
    },
    {
      title: "Close Price",
      dataIndex: "close_price",
      key: "close_price",
      width: 130,
      render: (val) => FormatUSD(val),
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
          {FormatUSD(pnl)}
        </span>
      ),
    },
    {
      title: "Trade Duration",
      dataIndex: "trade_duration",
      key: "trade_duration",
      width: 158.625,
      render: (duration) => {
        if (!duration) return "N/A";

        const regex = /(\d+)\s+days\s+(\d{2}):(\d{2}):(\d{2})/;
        const match = duration.match(regex);
        if (!match) return duration;

        const [, days, hours, minutes] = match.map(Number);

        if (days > 0) return `${days}d`;
        if (hours > 0 && minutes > 0) return `${hours}h ${minutes}m`;
        if (hours > 0) return `${hours}h`;
        if (minutes > 0) return `${minutes}m`;

        return "0m";
      },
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
      title: "Commission",
      dataIndex: "commission",
      key: "commission",
      width: 140,
      render: (val) => FormatUSD(val),
    },
    {
      title: "Fees",
      dataIndex: "fee",
      key: "fee",
      width: 130,
      render: (val) => FormatUSD(val),
    },
    // {
    //   title: "Graph",
    //   dataIndex: "graph",
    //   key: "graph",
    //   width: 110,
    //   render: () => <MiniGraph data={sampleData} />,
    // },
  ];
  return (
    <Flex className="tradinghistory-table-container">
      <CustomTable
        columns={columns}
        data={trading_history}
        totalItems={trading_history?.length}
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

import CustomTable from "../../../ReusableComponents/CustomTable/CustomTable";
import { FormatUSD } from "../../../utils/helpers/string";
import "./TradingHistoryTable.scss";
import { Flex, Spin } from "antd";

const TradingHistoryTable = ({ trading_history }) => {
  console.log(trading_history, "trading_historytrading_history");
  const columns = [
    {
      title: "Open Time",
      dataIndex: "open_time",
      key: "open_time",
      width: 158.625,
      render: (id) => id ?? "N/A",
    },
    {
      title: "Symbol",
      dataIndex: "symbol",
      key: "symbol",
      width: 158.625,
    },
    {
      title: "Action",
      dataIndex: "in_action",
      key: "in_action",
      width: 158.625,
      render: (action) => (
        <span style={{ color: action === "BUY" ? "#39912F" : "#CB2F2E" }}>
          {action}
        </span>
      ),
    },
    {
      title: "Product",
      dataIndex: "product_name",
      key: "product_name",
      width: 158.625,
    },
    {
      title: "Volume",
      dataIndex: "volume",
      key: "volume",
      width: 120,
    },
    {
      title: "Net P&L",
      dataIndex: "pnl",
      key: "pnl",
      width: 158.625,
      render: (val) => (
        <span style={{ color: parseFloat(val) >= 0 ? "#39912F" : "#CB2F2E" }}>
          {FormatUSD(val)}
        </span>
      ),
    },
    {
      title: "Commission",
      dataIndex: "commission",
      key: "commission",
      width: 158.625,
    },
    {
      title: "Trade Duration",
      dataIndex: "trade_duration",
      key: "trade_duration",
      width: 158.625,
    },
    {
      title: "Open Price",
      dataIndex: "open_price",
      key: "open_price",
      width: 158.625,
      render: (val) => FormatUSD(val),
    },
    {
      title: "Close Price",
      dataIndex: "close_price",
      key: "close_price",
      width: 158.625,
      render: (val) => FormatUSD(val),
    },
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

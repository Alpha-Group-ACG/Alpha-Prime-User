import CustomTable from "../../../ReusableComponents/CustomTable/CustomTable";
import { ReactComponent as DownIcon } from "../../../Assets/Icons/DownArrow.svg";
import { ReactComponent as AddIcon } from "../../../Assets/Icons/AddIcon.svg";
import { ReactComponent as WhiteIcon } from "../../../Assets/Icons/whiteAddIcon.svg";
import { FormatUSD } from "../../../utils/helpers/string";
import "./TradingHistoryTable.scss";
import { Flex } from "antd";
import moment from "moment";
import { useState } from "react";
import BorderButton from "../../../ReusableComponents/Button/BorderButton/BorderButton";
import { useTheme } from "../../../Context/ThemeContext";
import THAddTradeModal from "../THAddTradeModal/THAddTradeModal";
import { Link } from "react-router-dom";
import { setTradingDetails } from "../../../utils/redux/reducers/accountMetricsSlice";
import { useDispatch } from "react-redux";

const TradingHistoryTable = ({ trading_history }) => {
  const dispatch = useDispatch();
  const [modalOpen, setModalOpen] = useState(false);
  const [modalKey, setModalKey] = useState(0);
  const [selectedTrade, setSelectedTrade] = useState(null);
  const { darkMode } = useTheme();
  const isDark = darkMode === "dark-mode";

  const [sortedInfo, setSortedInfo] = useState({ field: null, order: null });

  const handleSortChange = (field, order) => {
    setSortedInfo({ field, order });

    if (!field || !order) return;

    const sortedData = [...trading_history].sort((a, b) => {
      const valA = a[field];
      const valB = b[field];

      if (valA == null) return 1;
      if (valB == null) return -1;

      if (typeof valA === "string") {
        return order === "ascend"
          ? valA.localeCompare(valB)
          : valB.localeCompare(valA);
      }

      return order === "ascend" ? valA - valB : valB - valA;
    });

    setSortedData(sortedData);
  };

  const [sortedData, setSortedData] = useState(trading_history);

  const renderWithFallback = (key, formatFn) => (val, row) => {
    if (!Object.prototype.hasOwnProperty.call(row ?? {}, key)) return "N/A";
    if (val === null || val === undefined || val === "") return "-";
    return formatFn ? formatFn(val, row) : val;
  };

  const buildSortableTitle = (label, dataIndex) => {
    const isSorted = sortedInfo.field === dataIndex;
    const isAscend = sortedInfo.order === "ascend";

    return (
      <div
        className="icon"
        onClick={() => {
          const newOrder = isSorted && isAscend ? "descend" : "ascend";
          handleSortChange(dataIndex, newOrder);
        }}
        style={{
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          gap: "6px",
        }}
      >
        {label}
        <DownIcon
          style={{
            transform: isSorted
              ? isAscend
                ? "rotate(180deg)"
                : "rotate(0deg)"
              : "none",
            transition: "transform 0.2s ease",
          }}
        />
      </div>
    );
  };

  const columns = [
    {
      title: "Id",
      dataIndex: "account_id",
      key: "account_id",
      width: 158.625,
      render: renderWithFallback("account_id"),
    },
    {
      title: "Chart",
      dataIndex: "close_time",
      key: "chart",
      width: 158.625,
      render: renderWithFallback("close_time", (time, row) => (
        <Link
          to={"/trading-details"}
          onClick={() => dispatch(setTradingDetails(row))}
          target="_blank"
        >
          Chart
        </Link>
      )),
    },
    {
      title: "Open Time",
      dataIndex: "open_time",
      key: "open_time",
      width: 158.625,
      render: renderWithFallback("open_time", (time) => (
        <>
          <div>{moment(time).format("DD MMM YYYY")}</div>
          <div>{moment(time).format("HH:mm:ss")}</div>
        </>
      )),
    },
    {
      title: "Close Time",
      dataIndex: "close_time",
      key: "close_time",
      width: 158.625,
      render: renderWithFallback("close_time", (time) => (
        <>
          <div>{moment(time).format("DD MMM YYYY")}</div>
          <div>{moment(time).format("HH:mm:ss")}</div>
        </>
      )),
    },
    {
      title: buildSortableTitle("Symbol", "symbol"),
      dataIndex: "symbol",
      key: "symbol",
      width: 150,
      render: renderWithFallback("symbol"),
    },
    {
      title: buildSortableTitle("Action", "in_action"),
      dataIndex: "in_action",
      key: "in_action",
      width: 150,
      render: (action, row) =>
        renderWithFallback("in_action", (val) => (
          <span style={{ color: val === "BUY" ? "#39912F" : "#CB2F2E" }}>
            {val}
          </span>
        ))(action, row),
    },
    {
      title: buildSortableTitle("Lots", "volume"),
      dataIndex: "volume",
      key: "volume",
      width: 110,
      render: renderWithFallback("volume"),
    },
    {
      title: "SL(pips)",
      dataIndex: "sl",
      key: "sl",
      width: 120,
      render: renderWithFallback("sl"),
    },
    {
      title: "TP(pips)",
      dataIndex: "tp",
      key: "tp",
      width: 120,
      render: renderWithFallback("tp"),
    },
    {
      title: "Open Price",
      dataIndex: "open_price",
      key: "open_price",
      width: 130,
      render: renderWithFallback("open_price", FormatUSD),
    },
    {
      title: "Close Price",
      dataIndex: "close_price",
      key: "close_price",
      width: 130,
      render: renderWithFallback("close_price", FormatUSD),
    },
    {
      title: "Pips",
      dataIndex: "pips",
      key: "pips",
      width: 110,
      render: (_, row) => {
        const hasPrices =
          Object.prototype.hasOwnProperty.call(row, "open_price") &&
          Object.prototype.hasOwnProperty.call(row, "close_price");

        if (!hasPrices) return "N/A";
        if (row.open_price === null || row.close_price === null) return "-";

        const pips = (row.close_price - row.open_price).toFixed(2);
        return (
          <span style={{ color: parseFloat(pips) < 0 ? "#CB2F2E" : "#39912F" }}>
            {pips}
          </span>
        );
      },
    },
    {
      title: "Net P&L",
      dataIndex: "net_pnl",
      key: "net_pnl",
      width: 110,
      render: (net_pnl, row) =>
        renderWithFallback("net_pnl", (val) => (
          <span style={{ color: parseFloat(val) < 0 ? "#CB2F2E" : "#39912F" }}>
            {FormatUSD(val)}
          </span>
        ))(net_pnl, row),
    },
    {
      title: "Profit",
      dataIndex: "pnl",
      key: "pnl",
      width: 110,
      render: (pnl, row) =>
        renderWithFallback("pnl", (val) => (
          <span style={{ color: parseFloat(val) < 0 ? "#CB2F2E" : "#39912F" }}>
            {FormatUSD(val)}
          </span>
        ))(pnl, row),
    },
    {
      title: buildSortableTitle("Commission", "commission"),
      dataIndex: "commission",
      key: "commission",
      width: 140,
      render: renderWithFallback("commission", FormatUSD),
    },
    {
      title: "Fees",
      dataIndex: "fee",
      key: "fee",
      width: 130,
      render: renderWithFallback("fee", FormatUSD),
    },
    {
      title: "Action",
      key: "action",
      width: 180,
      render: (_, row) => (
        <Flex>
          <BorderButton
            text="Add Trade"
            controlHeight={30}
            leftIcon={isDark ? <WhiteIcon /> : <AddIcon />}
            onClick={() => {
              setSelectedTrade(row);
              setModalKey((prev) => prev + 1);
              setModalOpen(true);
            }}
          />
        </Flex>
      ),
    },
  ];

  return (
    <>
      <Flex className="tradinghistory-table-container">
        <CustomTable
          columns={columns}
          data={sortedData}
          totalItems={sortedData?.length}
          serverSide={false}
          pageSize={10}
          CurrentPageNo={1}
          setPageSize={() => {}}
          triggerChange={() => {}}
          rowId="key"
          showTotalRow={false}
        />
      </Flex>

      <THAddTradeModal
        key={modalKey}
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        trading_history={selectedTrade}
      />
    </>
  );
};

export default TradingHistoryTable;

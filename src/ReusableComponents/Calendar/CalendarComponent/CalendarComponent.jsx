import React from "react";
import "./CalendarComponent.scss";
import { Flex } from "antd";
import CustomTable from "../../../ReusableComponents/CustomTable/CustomTable";
import CurveGraph from "../../Graph/CurveGraph/CurveGraph";
import NormalButton from "../../Button/NormalButton/NormalButton";
import { ReactComponent as RightArrow } from "../../../Assets/Icons/RightArrow.svg";
import { ReactComponent as LeftArrow } from "../../../Assets/Icons/LeftArrow.svg";
import { FormatUSD } from "../../../utils/helpers/string";
import moment from "moment";

const CalendarComponent = ({ selectedDateValue, setSelectedDateValue }) => {
  const data = selectedDateValue;

  const stats = {
    total_trades: data.length,
    total_volume: data.reduce((sum, item) => sum + item.volume, 0),
    total_pnl: data.reduce((sum, item) => sum + item.pnl, 0),
    total_commissions: data.reduce((sum, item) => sum + item.commission, 0),
    winners: data.filter((item) => item.pnl > 0).length,
    losers: data.filter((item) => item.pnl < 0).length,
    winrate:
      (
        (data.filter((item) => item.pnl > 0).length / data.length) *
        100
      ).toFixed(2) + "%",
    gross_pnl: data.reduce((sum, item) => sum + item.pnl, 0),
    profit_factor: (() => {
      const grossProfits = data
        .filter((item) => item.pnl > 0)
        .reduce((sum, item) => sum + item.pnl, 0);
      const grossLosses = Math.abs(
        data
          .filter((item) => item.pnl < 0)
          .reduce((sum, item) => sum + item.pnl, 0)
      );
      return grossLosses > 0 ? (grossProfits / grossLosses).toFixed(2) : "-";
    })(),
  };
  const dummySeries = [
    {
      name: "Long Balance",
      data: data
        .sort((a, b) => new Date(a.open_time) - new Date(b.open_time)) // Sort by open_time
        .reduce((acc, item, index) => {
          const prevPnl = index > 0 ? acc[index - 1] : 0;
          acc.push(prevPnl + item.pnl);
          return acc;
        }, []),
    },
  ];

  const categories = data
    .sort((a, b) => new Date(a.open_time) - new Date(b.open_time))
    .map((item) => moment(item.open_time).format("HH:MM a"));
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

  const dataInfo = [
    {
      title: "Total Trades",
      value: stats.total_trades.toLocaleString(),
    },
    {
      title: "Winners",
      value: stats.winners.toLocaleString(),
    },
    {
      title: "Symbol",
      value: data[0]?.symbol || "N/A", // Use the first trade's symbol or fallback
    },
    {
      title: "Gross P&L",
      value: FormatUSD(stats.gross_pnl),
    },
    {
      title: "Commissions",
      value: FormatUSD(stats.total_commissions),
    },
  ];

  const dataInfo2 = [
    {
      title: "Winrate",
      value: stats.winrate,
    },
    {
      title: "Losers",
      value: stats.losers.toLocaleString(),
    },
    {
      title: "Trade Type",
      value: data[0]?.in_action || "N/A", // Use the first trade's action or fallback
    },
    {
      title: "Volume",
      value: stats.total_volume.toLocaleString(),
    },
    {
      title: "Profit Factor",
      value: stats.profit_factor,
    },
  ];
  return (
    <Flex className="main-calender-component" vertical>
      <Flex className="component-header">
        <Flex className="chose-date">
          <LeftArrow />
          <p>Tuesday, August 2023</p>
          <RightArrow />
        </Flex>
        <NormalButton text="View Note" controlHeight={30} />
      </Flex>
      <Flex className="graph-and-data">
        <Flex className="info-graph">
          <p>Net P & L $10,000</p>
          <CurveGraph
            series={dummySeries}
            categories={categories}
            graphType="Balance"
            barType="area"
            height={200}
          />
        </Flex>
        <Flex className="data-info-box">
          <Flex className="row-data">
            {dataInfo.map((item, index) => (
              <Flex className="inner-data" key={index}>
                <p>{item.title}</p>
                <p>{item.value}</p>
              </Flex>
            ))}
          </Flex>
          <Flex className="row-data">
            {dataInfo2.map((item, index) => (
              <Flex className="inner-data" key={index}>
                <p>{item.title}</p>
                <p>{item.value}</p>
              </Flex>
            ))}
          </Flex>
        </Flex>
      </Flex>

      <Flex className="Calender-table">
        <CustomTable
          columns={columns}
          data={data}
          serverSide={false}
          pageSize={10}
          totalItems={data?.length}
          CurrentPageNo={1}
          setPageSize={() => {}}
          triggerChange={() => {}}
          rowId="id"
          showTotalRow={false}
        />
      </Flex>
    </Flex>
  );
};

export default CalendarComponent;

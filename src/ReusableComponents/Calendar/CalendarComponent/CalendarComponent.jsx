import React from "react";
import "./CalendarComponent.scss";
import { Flex } from "antd";
import CustomTable from "../../../ReusableComponents/CustomTable/CustomTable";
import CurveGraph from "../../Graph/CurveGraph/CurveGraph";
import NormalButton from "../../Button/NormalButton/NormalButton";
import { ReactComponent as RightArrow } from "../../../Assets/Icons/RightArrow.svg";
import { ReactComponent as LeftArrow } from "../../../Assets/Icons/LeftArrow.svg";

const CalendarComponent = ({ isDark }) => {
  const dummySeries = [
    {
      name: "Long Balance",
      data: [50000, 100000, 120000],
    },
  ];
  const dummyCategories = ["11:23AM", "12:43PM", "01:23PM", "02:23PM"];
  const columns = [
    {
      title: "Open Time",
      dataIndex: "open_Time",
      key: "open_Time",
      width: 158.625,
      render: (id) => id ?? "N/A",
    },
    {
      title: "Ticker",
      dataIndex: "ticker",
      key: "ticker",
      width: 158.625,
    },
    {
      title: "Action",
      dataIndex: "action",
      key: "action",
      width: 158.625,
      render: (action) => (
        <span style={{ color: action === "BUY" ? "#39912F" : "#CB2F2E" }}>
          {action}
        </span>
      ),
    },
    {
      title: "Instrument",
      dataIndex: "instrument",
      key: "instrument",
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
      dataIndex: "net_profit_loss",
      key: "net_profit_loss",
      width: 158.625,
      render: (val) => (
        <span style={{ color: parseFloat(val) >= 0 ? "#39912F" : "#CB2F2E" }}>
          {val}
        </span>
      ),
    },
    {
      title: "N ROI",
      dataIndex: "n_roi",
      key: "n_roi",
      width: 158.625,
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
  ];

  const data = Array.from({ length: 100 }, (_, i) => {
    const isBuy = i % 2 === 0;
    const profit = isBuy ? `+${100 + i}` : `-${50 + i}`;
    return {
      id: i + 1,
      open_Time: "16:25:02",
      ticker: "NAS100",
      action: isBuy ? "BUY" : "SELL",
      instrument: "NASDAQ CFD",
      volume: "10",
      net_profit_loss: profit,
      n_roi: `${(Math.random() * 5).toFixed(2)}%`,
      commission: `$${(Math.random() * 5).toFixed(2)}`,
      trade_duration: `${Math.floor(Math.random() * 60)} min`,
    };
  });
  const dataInfo = [
    {
      title: "Total Trades",
      value: "12,000",
    },
    {
      title: "Winners",
      value: "$100",
    },
    {
      title: "Symbol",
      value: "EUR/USD",
    },
    {
      title: "Gross P&L",
      value: "$3,110,320",
    },
    {
      title: "Commissions",
      value: "$0",
    },
  ];
  const dataInfo2 = [
    {
      title: "Winrate",
      value: "12%",
    },
    {
      title: "Losers",
      value: "$23",
    },
    {
      title: "Trade Type",
      value: "Sell",
    },
    {
      title: "Volume",
      value: "20",
    },
    {
      title: "Profit Factor",
      value: "-",
    },
  ];
  return (
    <Flex className="main-calender-component" vertical>
      <Flex className="component-header">
        <Flex className="chose-date">
          <LeftArrow />
          <p>Tuesday,August 2023</p>
          <RightArrow />
        </Flex>
        <NormalButton text="View Note" controlHeight={30} />
      </Flex>
      <Flex className="graph-and-data">
        <Flex className="info-graph">
          <p>Net P & L $10,000</p>
          <CurveGraph
            series={dummySeries}
            categories={dummyCategories}
            graphType="Balance"
            barType="area"
            height={155}
          />
        </Flex>
        <Flex className="data-info-box">
          <Flex className="row-data">
            {dataInfo.map((item, index) => (
              <Flex className="inner-data">
                <p>{item.title}</p>
                <p>{item.value}</p>
              </Flex>
            ))}
          </Flex>
          <Flex className="row-data">
            {dataInfo2.map((item, index) => (
              <Flex className="inner-data">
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
          totalItems={data.length}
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

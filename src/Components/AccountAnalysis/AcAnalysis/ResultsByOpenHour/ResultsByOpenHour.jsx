import { Flex } from "antd";
import "./ResultsByOpenHour.scss";
import CustomTable from "../../../../ReusableComponents/CustomTable/CustomTable";
import CandleGraph from "../../../../ReusableComponents/Graph/CandleGraph/CandleGraph";
import { getAccountAnalysis } from "../../../../utils/apis/accountAnalysis";
import { useSelector } from "react-redux";
import { useEffect, useState } from "react";

const ResultsByOpenHour = ({ accountAnalysis }) => {
  const chartData = {
    time: accountAnalysis?.result_by_open_hour?.chart_data?.duration ?? [],
    data:
      accountAnalysis?.result_by_open_hour?.chart_data?.average_profit_loss ??
      [],
  };

  const columns = [
    {
      title: "Day",
      dataIndex: "duration",
      key: "duration",
      width: 160,
    },
    {
      title: "No. Of Trades",
      dataIndex: "no_of_trade",
      key: "no_of_trade",
      width: 160,
    },
    {
      title: "Result",
      dataIndex: "results",
      key: "results",
      width: 160,
      render: (value) => {
        const formatted = `$${Math.abs(value).toFixed(2)}`;
        return (
          <span style={{ color: value >= 0 ? "#39912F" : "#CB2F2E" }}>
            {value >= 0 ? `+${formatted}` : `-${formatted}`}
          </span>
        );
      },
    },
  ];

  return (
    <Flex className="open-hour-container">
      {/* <ResultsByOpenHourGraph /> */}
      <Flex className="candle-graph-main-container bb-generic">
        <p className="graph-container-label">Average profit/ loss</p>
        <Flex className="graph-wrapper">
          <CandleGraph
            data={chartData}
            graphType="Monthly Performance"
            dataSymbol="amount"
          />
        </Flex>
      </Flex>

      <Flex className="open-hour-table">
        <p className="open-hour-header bb-generic">Result by Open Hour</p>
        <CustomTable
          columns={columns}
          data={accountAnalysis?.result_by_open_hour?.data || []}
          totalItems={accountAnalysis?.result_by_open_hour?.data?.length || 0}
          pageSize={10}
          setPageSize={() => {}}
          CurrentPageNo={1}
          rowId="key"
          triggerChange={() => {}}
        />
      </Flex>
    </Flex>
  );
};

export default ResultsByOpenHour;

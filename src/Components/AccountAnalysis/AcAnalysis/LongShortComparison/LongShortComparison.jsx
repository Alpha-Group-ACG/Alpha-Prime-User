import { Flex } from "antd";
import "./LongShortComparison.scss";
import CustomTable from "../../../../ReusableComponents/CustomTable/CustomTable";
import CandleGraph from "../../../../ReusableComponents/Graph/CandleGraph/CandleGraph";
import { FormatUSD } from "../../../../utils/helpers/string";

const LongShortComparison = ({ longShortComp }) => {
  const columns = [
    {
      title: "Close",
      dataIndex: "instrument",
      key: "instrument",
      width: 180,
      render: (value) => (
        <div className="instrument-cell">
          <span className="flag-placeholder"></span>
          {value}
        </div>
      ),
    },
    {
      title: "No. of Trades",
      dataIndex: "number_of_trade",
      key: "number_of_trade",
      align: "center",
      width: 180,
    },
    {
      title: "Results",
      dataIndex: "results",
      key: "results",
      align: "center",
      width: 180,
      render: (value) => {
        const result = Number(value) || 0;
        return (
          <span className={result < 0 ? "negative_value" : "positive_value"}>
            {FormatUSD(result)}
          </span>
        );
      },
    },
    {
      title: "Long Trades",
      className: "long-trades-header",
      // width: 180,
      children: [
        {
          title: "No. of Trades",
          dataIndex: "long_trade",
          className: "long-no-trades",
          key: "long_trade",
          align: "center",
          width: 180,
        },
        {
          title: "Results",
          dataIndex: "long_result",
          className: "long-result",
          key: "long_result",
          align: "center",
          width: 180,
          render: (value) => {
            const result = Number(value) || 0;
            return (
              <span
                className={result < 0 ? "negative_value" : "positive_value"}
              >
                {FormatUSD(result)}
              </span>
            );
          },
        },
      ],
    },
    {
      title: "Short Trades",
      className: "short-trades-header",
      // width: 180,
      children: [
        {
          title: "No. of Trades",
          dataIndex: "short_trade",
          className: "short-no-trades",
          key: "short_trade",
          align: "center",
          width: 180,
        },
        {
          title: "Results",
          dataIndex: "short_result",
          className: "short-result",
          key: "short_result",
          align: "center",
          width: 180,
          render: (value) => {
            const result = Number(value) || 0;
            return (
              <span
                className={result < 0 ? "negative_value" : "positive_value"}
              >
                {FormatUSD(result)}
              </span>
            );
          },
        },
      ],
    },
  ];

  const tableData = longShortComp.map(([instrument, metrics], index) => ({
    key: index.toString(), // Add a unique key for each row
    instrument,
    number_of_trade: metrics.number_of_trade,
    results: metrics.results,
    long_trade: metrics.long_trade,
    long_result: metrics.long_result,
    short_trade: metrics.short_trade,
    short_result: metrics.short_result,
  }));

  const chartData = {
    time: longShortComp.map(([instrument]) => instrument),
    data: longShortComp.map(([, metrics]) => metrics.results),
  };
  console.log(" ", longShortComp);
  console.log("chartData", chartData);

  return (
    <Flex className="longshort-comparison-container">
      <Flex className="candle-graph-main-container">
        <p className="graph-container-label">Long Balance</p>
        <Flex className="ls-graph-wrapper bb-generic">
          <CandleGraph
            data={chartData}
            graphType="Long Balance"
            dataSymbol="amount"
          />
        </Flex>

        <Flex className="long-short-comp-table">
          <p className="alpha-prime-header bb-generic">Result by Instruments</p>
          <CustomTable
            columns={columns}
            data={tableData}
            totalItems={tableData.length} // ✅ FIXED
            serverSide={false}
            pageSize={10}
            CurrentPageNo={1}
            setPageSize={() => {}}
            triggerChange={() => {}}
            rowId="key"
            showTotalRow={false}
          />
        </Flex>
      </Flex>

      {/* <LongShortComparisonGraph /> */}
    </Flex>
  );
};

export default LongShortComparison;

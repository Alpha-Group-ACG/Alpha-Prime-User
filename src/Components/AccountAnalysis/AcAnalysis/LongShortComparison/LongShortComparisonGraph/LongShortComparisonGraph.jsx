import React from "react";
import { Flex } from "antd";
import "./LongShortComparisonGraph.scss";
import { FormatUSD } from "../../../../../utils/helpers/string";
import CandleGraph from "../../../../../ReusableComponents/Graph/CandleGraph/CandleGraph";
import CustomTable from "../../../../../ReusableComponents/CustomTable/CustomTable";

const dummyData = {
  time: [
    "EUR/JPY.lmax",
    "EUR/USD.lmax",
    "GBPAUD.lmax",
    "GBPCAD.lmax",
    "GBP/JPY.lmax",
    "GBP/USD.lmax",
    "NZD/USD.lmax",
    "USD/CAD.lmax",
    "USD/CHF.lmax",
    "XAU/USDm.lmax",
  ],
  data: [-600, -400, 1000, 600, 800, -500, -400, -450, 1000, 500],
};

// const columns = [
//   {
//     title: "Instruments",
//     dataIndex: "instrument",
//     render: (value) => (
//       <div className="instrument-cell">
//         <span className="flag-placeholder"></span>
//         {value}
//       </div>
//     ),
//   },
//   {
//     title: "No. of Trades",
//     dataIndex: "number_of_trade",
//   },
//   {
//     title: "Result",
//     dataIndex: "results",
//     render: (value) => {
//       const result = Number(value) || 0;
//       return (
//         <span className={result < 0 ? "negative_value" : "positive_value"}>
//           {FormatUSD(result)}
//         </span>
//       );
//     },
//   },
//   // {
//   //   title: "Long Trades",
//   //   children: [
//   //     {
//   //       title: "No. of Trades",
//   //       dataIndex: "long_trade",
//   //     },
//   //     {
//   //       title: "Result",
//   //       dataIndex: "long_result",
//   //       render: (value) => {
//   //         const result = Number(value) || 0;
//   //         return (
//   //           <span className={result < 0 ? "negative_value" : "positive_value"}>
//   //             {FormatUSD(result)}
//   //           </span>
//   //         );
//   //       },
//   //     },
//   //   ],
//   // },
//   // {
//   //   title: "Short Trades",
//   //   children: [
//   //     {
//   //       title: "No. of Trades",
//   //       dataIndex: "short_trade",
//   //     },
//   //     {
//   //       title: "Result",
//   //       dataIndex: "short_result",
//   //       render: (value) => {
//   //         const result = Number(value) || 0;
//   //         return (
//   //           <span className={result < 0 ? "negative_value" : "positive_value"}>
//   //             {FormatUSD(result)}
//   //           </span>
//   //         );
//   //       },
//   //     },
//   //   ],
//   // },

//   {
//     title: "Long Trades",
//     className: "long-trades-header", // <-- Add this
//     children: [
//       {
//         title: "No. of Trades",
//         dataIndex: "long_trade",
//       },
//       {
//         title: "Result",
//         dataIndex: "long_result",
//         render: (value) => {
//           const result = Number(value) || 0;
//           return (
//             <span className={result < 0 ? "negative_value" : "positive_value"}>
//               {FormatUSD(result)}
//             </span>
//           );
//         },
//       },
//     ],
//   },
//   {
//     title: "Short Trades",
//     className: "short-trades-header", // <-- Add this
//     children: [
//       {
//         title: "No. of Trades",
//         dataIndex: "short_trade",
//       },
//       {
//         title: "Result",
//         dataIndex: "short_result",
//         render: (value) => {
//           const result = Number(value) || 0;
//           return (
//             <span className={result < 0 ? "negative_value" : "positive_value"}>
//               {FormatUSD(result)}
//             </span>
//           );
//         },
//       },
//     ],
//   },
// ];

const columns = [
  {
    title: "Close",
    dataIndex: "instrument",
    key: "instrument",
    width: 180,
    render: (value) => (
      <Flex className="countries-flag">
        <img
          src="https://flagcdn.com/w40/us.png"
          alt="usd"
          className="flag-icon"
        />
        <span className="currency-code">USD /</span>
        <img
          src="https://flagcdn.com/w40/jp.png"
          alt="jpy"
          className="flag-icon"
        />
        <span className="currency-code">JPY</span>
      </Flex>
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
            <span className={result < 0 ? "negative_value" : "positive_value"}>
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
            <span className={result < 0 ? "negative_value" : "positive_value"}>
              {FormatUSD(result)}
            </span>
          );
        },
      },
    ],
  },
];

const tableData = [
  {
    key: "1",
    instrument: "EUR / JPY",
    number_of_trade: "01",
    results: -186.24,
    long_trade: "01",
    long_result: -123.25,
    short_trade: "01",
    short_result: 0.0,
  },
  {
    key: "2",
    instrument: "EUR / USD",
    number_of_trade: "10",
    results: -186.24,
    long_trade: "10",
    long_result: 58.35,
    short_trade: "10",
    short_result: -0.2,
  },
  {
    key: "3",
    instrument: "GBP / AUD",
    number_of_trade: "04",
    results: -186.24,
    long_trade: "04",
    long_result: 0.0,
    short_trade: "04",
    short_result: 549.12,
  },
  {
    key: "4",
    instrument: "GBP / CAD",
    number_of_trade: "06",
    results: 171.41,
    long_trade: "06",
    long_result: 58.35,
    short_trade: "06",
    short_result: 0.0,
  },
  {
    key: "5",
    instrument: "GBP / JPY",
    number_of_trade: "10",
    results: 171.41,
    long_trade: "10",
    long_result: -123.25,
    short_trade: "10",
    short_result: 0.0,
  },
  {
    key: "6",
    instrument: "GBP / USD",
    number_of_trade: "04",
    results: 171.41,
    long_trade: "04",
    long_result: 0.2,
    short_trade: "04",
    short_result: 0.0,
  },
  {
    key: "7",
    instrument: "NZD / USD",
    number_of_trade: "01",
    results: 171.41,
    long_trade: "01",
    long_result: -123.25,
    short_trade: "01",
    short_result: 549.12,
  },
  {
    key: "8",
    instrument: "USD / CAD",
    number_of_trade: "02",
    results: -186.24,
    long_trade: "02",
    long_result: 58.35,
    short_trade: "02",
    short_result: -0.2,
  },
  {
    key: "9",
    instrument: "USD / CHF",
    number_of_trade: "10",
    results: 171.41,
    long_trade: "10",
    long_result: -123.25,
    short_trade: "10",
    short_result: -0.2,
  },
  {
    key: "10",
    instrument: "XAU / USD",
    number_of_trade: "01",
    results: -186.24,
    long_trade: "01",
    long_result: 0.0,
    short_trade: "01",
    short_result: -0.2,
  },
];

const LongShortComparisonGraph = () => {
  return (
    <Flex className="candle-graph-main-container">
      <p className="graph-container-label">Long Balance</p>
      <Flex className="ls-graph-wrapper bb-generic">
        <CandleGraph
          data={dummyData}
          graphType="Monthly Performance"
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
  );
};

export default LongShortComparisonGraph;

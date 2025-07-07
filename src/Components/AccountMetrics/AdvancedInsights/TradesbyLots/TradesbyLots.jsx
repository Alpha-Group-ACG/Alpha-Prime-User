import React, { useState } from "react";
import "./TradesbyLots.scss";
import LineChartWithLegend from "../../../../ReusableComponents/LineChartWithLegend/LineChartWithLegend";
import { Flex } from "antd";
import SegmentedControl from "../../../../ReusableComponents/SegmentedControl/SegmentedControl";
import Flag from "react-world-flags";
import moment from "moment";
import { FormatUSD } from "../../../../utils/helpers/string";

const TradesbyLots = ({ accountAnalysis }) => {
  const [selectedSegment, setSelectedSegment] = useState(() => {
    return localStorage.getItem("tradesLotsSegment") || "Risk per trade";
  });
  const [activeIndex, setActiveIndex] = useState(null);
  const CHART_COLORS = ["#E66933", "#877CED"];
  const data = accountAnalysis?.account_data_insights;
  const handleSegmentChange = (val) => {
    setSelectedSegment(val);
    localStorage.setItem("tradesLotsSegment", val);
    setActiveIndex(null);
  };

  const segmentXAxis = {
    "Risk per trade": data?.risk_per_trade?.date?.map((d) =>
      moment(d).format("DD MMM YYYY")
    ),
    "Concurrent trades & Lots per day": data?.concurrent_trades_lots?.date?.map(
      (d) => moment(d).format("DD MMM YYYY")
    ),
    "Trade & Lots per trade": data?.lots_per_trade?.date?.map((d) =>
      moment(d).format("DD MMM YYYY")
    ),
    "Lots per trade": data?.lots_per_trade_extra?.date?.map((d) =>
      moment(d).format("DD MMM YYYY")
    ),
  };

  const segmentData = {
    "Risk per trade": [
      {
        name: "Risk($) per trade",
        data: data?.risk_per_trade?.risk,
        yAxisIndex: 0,
      },
      {
        name: "Risk(%) per trade",
        data: data?.risk_per_trade?.risk_percent,
        yAxisIndex: 1,
      },
    ],

    "Concurrent trades & Lots per day": [
      {
        name: "Concurrent trades",
        data: data?.concurrent_trades_lots?.trade,
      },
      {
        name: "Lots per day",
        data: data?.concurrent_trades_lots?.lots,
      },
    ],
    "Trade & Lots per trade": [
      {
        name: "Trades",
        data: Array(data?.lots_per_trade?.lots?.length || 0)?.fill(
          data?.trades_and_lots_per_day?.trade[0]
        ),
      },
      {
        name: "Lots per trade",
        data: data?.lots_per_trade?.lots,
      },
    ],
    "Lots per trade": [
      {
        name: "Lots per trade (variant)",
        data: data?.lots_per_trade_extra?.lots,
      },
    ],
  };

  const segmentUnitFormatters = {
    "Risk per trade": {
      left: (val) => `${FormatUSD(val.toFixed(2))}`,
      right: (val) => `${val.toFixed(2)}%`,
    },
    "Concurrent trades & Lots per day": {
      left: (val) => `${val}`,
      right: (val) => `${val}`,
    },
    "Trade & Lots per trade": {
      left: (val) => `${val}`,
      right: (val) => `${val}`,
    },
    "Lots per trade": {
      left: (val) => `${val}`,
      right: (val) => `${val}`,
    },
  };

  function getCountryCodes(symbol) {
    if (symbol && symbol.length === 6) {
      const currencyToCountry = {
        USD: "US",
        EUR: "EU",
        JPY: "JP",
        GBP: "GB",
        AUD: "AU",
        CAD: "CA",
        CHF: "CH",
        NZD: "NZ",
        // Add more as needed
      };
      const base = symbol.slice(0, 3);
      const quote = symbol.slice(3, 6);
      return [currencyToCountry[base], currencyToCountry[quote]];
    }
    return [null, null];
  }

  const displaySeries =
    activeIndex === null
      ? segmentData[selectedSegment]
      : [segmentData[selectedSegment][activeIndex]];

  const chartColors = segmentData[selectedSegment]
    .map((_, idx) => CHART_COLORS[idx])
    .filter((_, idx) => activeIndex === null || idx === activeIndex);

  return (
    <Flex className="trades-by-lots">
      <Flex className="upper-container">
        {data?.symbols &&
          Object.entries(data.symbols).map(([symbol, stats]) => {
            const [countryCode1, countryCode2] = getCountryCodes(symbol);
            return (
              <Flex className="countries-container" key={symbol}>
                <Flex className="left-info">
                  <Flex className="countries-flag">
                    {countryCode1 && (
                      <Flag
                        code={countryCode1}
                        style={{
                          width: 18,
                          height: 18,
                          borderRadius: "100%",
                          objectFit: "cover",
                        }}
                      />
                    )}
                    <span className="currency-code">
                      {symbol.slice(0, 3)} /
                    </span>
                    {countryCode2 && (
                      <Flag
                        code={countryCode2}
                        style={{
                          width: 18,
                          height: 18,
                          borderRadius: "100%",
                          objectFit: "cover",
                        }}
                      />
                    )}
                    <span className="currency-code">{symbol.slice(3, 6)}</span>
                  </Flex>
                  <Flex className="currency-names">{symbol}</Flex>
                </Flex>
                <Flex className="right-info">
                  <div className="price">Profit: {stats.profit ?? "N/A"}</div>
                  <div className="change">
                    Lots: {stats.lots ?? "N/A"} | Trades:{" "}
                    {stats.trades ?? "N/A"}
                  </div>
                </Flex>
              </Flex>
            );
          })}
        {/* fallback if no symbols */}
        {!data?.symbols &&
          [...Array(4)].map((_, idx) => (
            <Flex className="countries-container" key={idx}>
              <Flex className="left-info">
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
                <Flex className="currency-names">
                  U.D DOLLOR / JAPANESE YEN
                </Flex>
              </Flex>
              <Flex className="right-info">
                <div className="price">115.451</div>
                <div className="change">+0.00177 (+0.13%)</div>
              </Flex>
            </Flex>
          ))}
      </Flex>

      <Flex className="lower-container">
        <Flex className="legend-container">
          <SegmentedControl
            options={[
              "Risk per trade",
              "Concurrent trades & Lots per day",
              "Trade & Lots per trade",
              "Lots per trade",
            ]}
            value={selectedSegment}
            onChange={handleSegmentChange}
            breakpoint={830}
            newClassName="round"
            className="lsb-segmented"
          />

          <Flex className="legend">
            {segmentData[selectedSegment].map((item, idx) => (
              <Flex
                className="legend-box"
                key={idx}
                onClick={() =>
                  setActiveIndex((prev) => (prev === idx ? null : idx))
                }
                style={{
                  cursor: "pointer",
                  opacity:
                    activeIndex === null || activeIndex === idx ? 1 : 0.4,
                }}
              >
                <p>{item.name}</p>
                <p
                  className={idx === 0 ? "orange-circle" : "purple-circle"}
                ></p>
              </Flex>
            ))}
          </Flex>
        </Flex>

        <LineChartWithLegend
          xCategories={segmentXAxis[selectedSegment]}
          series={displaySeries}
          colors={chartColors}
          unitFormatters={segmentUnitFormatters[selectedSegment]}
        />
      </Flex>
    </Flex>
  );
};

export default TradesbyLots;

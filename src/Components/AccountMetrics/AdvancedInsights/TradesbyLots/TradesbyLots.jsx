import React, { useState } from "react";
import "./TradesbyLots.scss";
import LineChartWithLegend from "../../../../ReusableComponents/LineChartWithLegend/LineChartWithLegend";
import { Flex } from "antd";
import SegmentedControl from "../../../../ReusableComponents/SegmentedControl/SegmentedControl";

const TradesbyLots = () => {
  const [selectedSegment, setSelectedSegment] = useState(() => {
    return localStorage.getItem("tradesLotsSegment") || "Risk per trade";
  });

  const handleSegmentChange = (val) => {
    setSelectedSegment(val);
    localStorage.setItem("tradesLotsSegment", val);
  };

  const xData = Array.from({ length: 35 }, (_, i) => `5988${i + 1}`);

  const segmentData = {
    "Risk per trade": [
      {
        name: "Risk($) per trade",
        data: Array.from({ length: xData.length }, () =>
          Math.floor(Math.random() * 40)
        ),
      },
      {
        name: "Risk(%) per trade",
        data: Array.from({ length: xData.length }, () =>
          parseFloat((Math.random() * 5 + 1).toFixed(2))
        ),
      },
    ],
    "Concurrent trades & Lots per day": [
      {
        name: "Concurrent trades",
        data: Array.from({ length: xData.length }, () =>
          Math.floor(Math.random() * 10 + 1)
        ),
      },
      {
        name: "Lots per day",
        data: Array.from({ length: xData.length }, () =>
          Math.floor(Math.random() * 20 + 5)
        ),
      },
    ],
    "Trade & Lots per trade": [
      {
        name: "Trades",
        data: Array.from({ length: xData.length }, () =>
          Math.floor(Math.random() * 15 + 2)
        ),
      },
      {
        name: "Lots per trade",
        data: Array.from({ length: xData.length }, () =>
          Math.floor(Math.random() * 3 + 1)
        ),
      },
    ],
    "Lots per trade": [
      {
        name: "Lots per trade (variant)",
        data: Array.from({ length: xData.length }, () =>
          Math.floor(Math.random() * 4 + 1)
        ),
      },
    ],
  };

  return (
    <Flex className="trades-by-lots">
      <Flex className="upper-container">
        {[...Array(4)].map((_, idx) => (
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
              <Flex className="currency-names">U.D DOLLOR / JAPANESE YEN</Flex>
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
              <Flex className="legend-box" key={idx}>
                <p>{item.name}</p>
                <p
                  className={idx === 0 ? "orange-circle" : "purple-circle"}
                ></p>
              </Flex>
            ))}
          </Flex>
        </Flex>

        <LineChartWithLegend
          xCategories={xData}
          series={segmentData[selectedSegment]}
        />
      </Flex>
    </Flex>
  );
};

export default TradesbyLots;

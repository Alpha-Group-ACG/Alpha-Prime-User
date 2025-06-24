import React, { useState } from "react";
import ReactApexChart from "react-apexcharts";
import "./TradingObjectiveChart.scss";
import SegmentedControl from "../SegmentedControl/SegmentedControl";
import { useTheme } from "../../Context/ThemeContext";
import BorderButton from "../../ReusableComponents/Button/BorderButton/BorderButton";

const TradingObjectiveChart = ({ balanceEquity }) => {
  const { darkMode } = useTheme();
  const isDark = darkMode === "dark-mode";

  const [selectedSegment, setSelectedSegment] = useState(() => {
    return localStorage.getItem("tradingObjectiveSegment") || "Profit";
  });

  const [activeSeries, setActiveSeries] = useState({
    Balance: true,
    Equity: true,
  });

  // Data processing
  const balanceData = Array.isArray(balanceEquity)
    ? balanceEquity.map((item) => item.balance)
    : [];

  const equityData = Array.isArray(balanceEquity)
    ? balanceEquity.map((item) => item.equity)
    : [];

  const timeLabels = Array.isArray(balanceEquity)
    ? balanceEquity.map((item) =>
        new Date(item.time).toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "short",
        })
      )
    : [];

  // Calculate profit (difference from initial balance)
  const initialBalance = balanceData.length > 0 ? balanceData[0] : 0;
  const profitData = balanceData.map((balance) => balance - initialBalance);

  // Balance series for area chart
  const balanceSeries = [
    { name: "Balance", data: balanceData },
    { name: "Equity", data: equityData },
  ];

  const filteredBalanceSeries = balanceSeries.filter(
    (s) => activeSeries[s.name]
  );

  // Profit series for bar chart
  const profitSeries = [{ name: "Profit", data: profitData }];

  // Y-axis range calculation
  const allValues = [...balanceData, ...equityData].filter(
    (val) => typeof val === "number"
  );
  const buffer = 5000;
  const dynamicMin =
    allValues.length > 0
      ? Math.floor((Math.min(...allValues) - buffer) / 1000) * 1000
      : 0;
  const dynamicMax =
    allValues.length > 0
      ? Math.ceil((Math.max(...allValues) + buffer) / 1000) * 1000
      : 10000;

  // Toggle series for Balance chart
  const toggleSeries = (seriesName) => {
    setActiveSeries((prev) => {
      const newState = {
        ...prev,
        [seriesName]: !prev[seriesName],
      };
      // Ensure at least one series is active
      if (!newState.Balance && !newState.Equity) {
        return { Balance: true, Equity: true };
      }
      return newState;
    });
  };

  // Balance chart options (area)
  const balanceOptions = {
    chart: {
      type: "area",
      background: "transparent",
      toolbar: { show: false },
      animations: { enabled: false },
    },
    colors: ["#6c5ce7", "#e17055"],
    dataLabels: { enabled: false },
    stroke: {
      curve: "stepline",
      width: 2,
    },
    fill: {
      type: "gradient",
      gradient: {
        shadeIntensity: 1,
        inverseColors: false,
        opacityFrom: 0.6,
        opacityTo: 0.1,
        stops: [0, 90, 100],
      },
    },
    xaxis: {
      categories: timeLabels,
      labels: {
        style: {
          colors: isDark ? "#ccc" : "#000",
          fontSize: "12px",
        },
      },
      axisTicks: { show: false },
      axisBorder: {
        color: isDark ? "#fff" : "#39393d",
      },
    },
    yaxis: {
      min: dynamicMin,
      max: dynamicMax,
      tickAmount: 7,
      labels: {
        formatter: (val) => `$${(val / 1000).toFixed(0)}K`,
        style: {
          colors: isDark ? "#ccc" : "#000",
          fontSize: "12px",
        },
      },
    },
    tooltip: {
      x: { show: true },
    },
    legend: { show: false },
    grid: {
      borderColor: isDark ? "#17150f" : "#a8a8a8",
    },
  };

  // Profit chart options (bar)
  const profitOptions = {
    chart: {
      type: "bar",
      background: "transparent",
      toolbar: { show: false },
      animations: { enabled: false },
    },
    plotOptions: {
      bar: {
        borderRadius: 4,
        borderRadiusApplication: "end",
        borderRadiusWhenStacked: "last",
        columnWidth: "50%",
      },
    },
    dataLabels: { enabled: false },
    xaxis: {
      categories: timeLabels,
      labels: {
        style: {
          colors: isDark ? "#ccc" : "#000",
          fontSize: "12px",
        },
      },
      axisTicks: { show: false },
      axisBorder: {
        color: isDark ? "#fff" : "#39393d",
      },
    },
    yaxis: {
      min: Math.min(0, ...profitData),
      max: Math.max(0, ...profitData) + 1000 || 10000,
      tickAmount: 7,
      labels: {
        formatter: (val) => `$${(val / 1000).toFixed(0)}K`,
        style: {
          colors: isDark ? "#ccc" : "#000",
          fontSize: "12px",
        },
      },
    },
    tooltip: {
      y: {
        formatter: (val) =>
          `$${val.toLocaleString(undefined, { minimumFractionDigits: 2 })}`,
        title: { formatter: () => "Profit:" },
      },
    },
    fill: { type: "solid" },
    colors: ["#9A721A"],
    grid: {
      borderColor: isDark ? "#17150f" : "#a8a8a8",
    },
    legend: { show: false },
  };

  // Check if there's enough data to render the chart
  const hasEnoughData = balanceEquity && balanceEquity.length >= 1;

  return (
    <div className="trading-objective-chart">
      <div className="heading">
        <p className="head-line">Trading Objective</p>
        <BorderButton text="02/02/2024 - 10/04/2024" controlHeight={38} />
      </div>
      <div className="legend-and-segmented">
        <SegmentedControl
          options={["Profit", "Balance"]}
          value={selectedSegment}
          onChange={(val) => {
            setSelectedSegment(val);
            localStorage.setItem("tradingObjectiveSegment", val);
          }}
          innerWidth="1000px"
          newClassName="round"
          className="lsb-segmented"
        />
        {selectedSegment === "Balance" && (
          <div className="custom-legend">
            <div
              className={`legend-item ${
                activeSeries.Balance ? "" : "inactive"
              }`}
              onClick={() => toggleSeries("Balance")}
            >
              <span className="legend-color balance"></span>
              <span className="legend-label">Balance</span>
            </div>
            <div className="line"></div>
            <div
              className={`legend-item ${activeSeries.Equity ? "" : "inactive"}`}
              onClick={() => toggleSeries("Equity")}
            >
              <span className="legend-color equity"></span>
              <span className="legend-label">Equity</span>
            </div>
          </div>
        )}
      </div>
      <ReactApexChart
        options={selectedSegment === "Balance" ? balanceOptions : profitOptions}
        series={
          selectedSegment === "Balance" ? filteredBalanceSeries : profitSeries
        }
        type={selectedSegment === "Balance" ? "area" : "bar"}
        height={260}
      />
    </div>
  );
};

export default TradingObjectiveChart;

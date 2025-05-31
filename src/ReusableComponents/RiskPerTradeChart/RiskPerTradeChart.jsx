import React from "react";
import ReactApexChart from "react-apexcharts";
import "./RiskPerTradeChart.scss";
import { useTheme } from "../../Context/ThemeContext";

const RiskPerTradeChart = () => {
  const { darkMode } = useTheme();
  const isDark = darkMode === "dark-mode";

  const xCategories = [
    "59883616",
    "59890903",
    "59883638",
    "59883616",
    "59890903",
    "59883616",
    "59890903",
    "59883638",
    "59883616",
    "59890903",
    "59883638",
    "59883616",
    "59890903",
    "59883616",
    "59890903",
    "59883638",
    "59883616",
    "59890903",
    "59883616",
    "59890903",
    "59883616",
    "59890903",
    "59883638",
    "59883616",
    "59890903",
    "59883638",
    "59883616",
    "59890903",
    "59883616",
    "59890903",
    "59883638",
    "59883616",
    "59890903",
    "59883616",
    "59890903",
  ];

  const chartOptions = {
    chart: {
      type: "line",
      background: "transparent",
      toolbar: { show: false },
      zoom: { enabled: false },
    },
    colors: ["#9A721A", "#6c5ce7"],
    dataLabels: { enabled: false },
    stroke: { curve: "smooth", width: 2 },
    xaxis: {
      categories: xCategories,
      tickPlacement: "between",
      labels: {
        rotate: -45,
        rotateAlways: true,
        hideOverlappingLabels: false,
        showDuplicates: false,
        trim: false,
        style: {
          colors: isDark ? "#ccc" : "#393939",
          fontSize: "10px",
        },
      },
      axisTicks: { show: false },
      axisBorder: { color: isDark ? "#393939" : "#ccc" },
    },
    yaxis: [
      {
        labels: {
          formatter: (val) => `$${val.toFixed(2)}`,
          style: { colors: isDark ? "#393939" : "#333" },
        },
      },
      {
        opposite: true,
        labels: {
          formatter: (val) => `${val.toFixed(2)}%`,
          style: { colors: isDark ? "#393939" : "#333" },
        },
      },
    ],
    tooltip: {
      shared: true,
      intersect: false,
      y: [
        { formatter: (val) => `$${val.toFixed(2)}` },
        { formatter: (val) => `${val.toFixed(2)}%` },
      ],
    },
    legend: {
      position: "top",
      horizontalAlign: "right",
      labels: {
        colors: isDark ? "#fff" : "#000",
      },
      markers: {
        width: 10,  
        height: 10,
        radius: 50, // keep it round
        fillColors: undefined, // allow Apex to auto-color
        strokeColor: "transparent", // remove white ring
        strokeWidth: 0,
      },
    },
  };

  const chartSeries = [
    {
      name: "Risk($) per trade",
      data: Array.from({ length: xCategories.length }, () =>
        Math.floor(Math.random() * 40)
      ),
    },
    {
      name: "Risk(%) per trade",
      data: Array.from({ length: xCategories.length }, () =>
        parseFloat((Math.random() * 5 + 1).toFixed(2))
      ),
    },
  ];

  return (
    <div className="risk-per-trade-wrapper">
      <div className="risk-per-trade" style={{ overflowX: "auto" }}>
        <div style={{ width: `${xCategories.length * 39}px` }}>
          <ReactApexChart
            options={chartOptions}
            series={chartSeries}
            type="line"
            height={300}
          />
        </div>
      </div>
    </div>
  );
};

export default RiskPerTradeChart;

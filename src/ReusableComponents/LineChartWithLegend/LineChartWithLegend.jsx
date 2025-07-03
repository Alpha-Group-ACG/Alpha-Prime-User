import React from "react";
import ReactApexChart from "react-apexcharts";
import "./LineChartWithLegend.scss";
import { useTheme } from "../../Context/ThemeContext";

const LineChartWithLegend = ({
  xCategories = [],
  series = [],
  colors = ["#E66933", "#877CED"],
  height = 300,
  legendPosition = "top",
  legendAlign = "right",
  unitFormatters = {
    left: (val) => `${val.toFixed(2)}`,
    right: (val) => `${val.toFixed(2)}%`,
  },
}) => {
  const { darkMode } = useTheme();
  const isDark = darkMode === "dark-mode";

  const options = {
    chart: {
      type: "line",
      background: "transparent",
      toolbar: { show: false },
      zoom: { enabled: false },
    },
    colors,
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
          colors: isDark ? "#2F2820" : "#cfd0cb",
          fontSize: "10px",
        },
      },
      axisTicks: { show: false },
      axisBorder: { color: isDark ? "#2F2820" : "#cfd0cb" },
    },
    yaxis: [
      {
        labels: {
          formatter: unitFormatters.left,
          style: { colors: isDark ? "#2F2820" : "#cfd0cb" },
        },
      },
      {
        opposite: true,
        labels: {
          formatter: unitFormatters.right,
          style: { colors: isDark ? "#2F2820" : "#cfd0cb" },
        },
      },
    ],
    tooltip: {
      shared: true,
      intersect: false,
      y: [
        {
          formatter: (val) => {
            const absVal = Math.abs(val).toFixed(2);
            return val < 0 ? `-$${absVal}` : `$${absVal}`;
          },
        },
        {
          formatter: (val) => {
            const absVal = Math.abs(val).toFixed(2);
            return val < 0 ? `-${absVal}%` : `${absVal}%`;
          },
        },
      ],
    },
    
    legend: {
      show: false,
    },
    grid: {
      borderColor: isDark ? "#2F2820" : "#cfd0cb",
    },
    responsive: [
      {
        breakpoint: 768,
        options: {
          chart: { height: 250 },
          xaxis: {
            labels: {
              rotate: -30,
              style: { fontSize: "9px" },
            },
          },
        },
      },
    ],
  };

  return (
    <div className="risk-per-trade-wrapper">
      <div className="risk-per-trade">
        <ReactApexChart
          options={options}
          series={series}
          type="line"
          height={height}
          width="100%"
        />
      </div>
    </div>
  );
};

export default LineChartWithLegend;

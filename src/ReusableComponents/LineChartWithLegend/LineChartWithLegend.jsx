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
    left: (val) => `$${val.toFixed(2)}`,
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
          formatter: unitFormatters.left,
          style: { colors: isDark ? "#393939" : "#333" },
        },
      },
      {
        opposite: true,
        labels: {
          formatter: unitFormatters.right,
          style: { colors: isDark ? "#393939" : "#333" },
        },
      },
    ],
    tooltip: {
      shared: true,
      intersect: false,
      y: [
        { formatter: unitFormatters.left },
        { formatter: unitFormatters.right },
      ],
    },
    legend: {
      position: legendPosition,
      horizontalAlign: legendAlign,
      labels: {
        colors: isDark ? "#fff" : "#000",
      },
      markers: {
        width: 10,
        height: 10,
        radius: 50,
        fillColors: undefined,
        strokeColor: "transparent",
        strokeWidth: 0,
      },
    },
    grid: {
      borderColor: isDark ? "#17150f" : "#e0e0e0",
    },
  };

  return (
    <div className="risk-per-trade-wrapper">
      <div className="risk-per-trade" style={{ overflowX: "auto" }}>
        <div style={{ width: `${xCategories.length * 39}px` }}>
          <ReactApexChart
            options={options}
            series={series}
            type="line"
            height={height}
          />
        </div>
      </div>
    </div>
  );
};

export default LineChartWithLegend;

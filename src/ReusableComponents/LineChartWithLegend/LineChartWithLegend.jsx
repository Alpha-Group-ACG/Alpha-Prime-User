import React, { useMemo } from "react";
import ReactApexChart from "react-apexcharts";
import "./LineChartWithLegend.scss";
import { useTheme } from "../../Context/ThemeContext";

const LineChartWithLegend = ({
  xCategories = [],
  series = [],
  colors = ["#E66933", "#877CED"],
  height = 300,
  unitFormatters = {
    left: (val) => `${val.toFixed(2)}`,
    right: (val) => `${val.toFixed(2)}%`,
  },
}) => {
  const { darkMode } = useTheme();
  const isDark = darkMode === "dark-mode";

  const manyPoints = xCategories.length > 15;

  const options = useMemo(
    () => ({
      chart: {
        type: "line",
        background: "transparent",
        toolbar: { show: false },
        zoom: { enabled: false },
      },
      colors,
      stroke: {
        curve: "smooth",
        width: 2,
      },
      markers: {
        size: 0, // <-- Remove all point markers
      },
      xaxis: {
        categories: xCategories,
        tickPlacement: "between",
        labels: {
          rotate: -45,
          style: {
            colors: isDark ? "#2F2820" : "#cfd0cb",
            fontSize: "10px",
            cssClass: "custom-xaxis-label",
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
            formatter: (v) =>
              v < 0 ? `-$${Math.abs(v).toFixed(2)}` : `$${v.toFixed(2)}`,
          },
          {
            formatter: (v) =>
              v < 0 ? `-${Math.abs(v).toFixed(2)}%` : `${v.toFixed(2)}%`,
          },
        ],
      },
      legend: { show: false },
      grid: { borderColor: isDark ? "#2F2820" : "#cfd0cb" },
      responsive: [
        {
          breakpoint: 992,
          options: {
            stroke: { width: manyPoints ? 1.5 : 2 },
            xaxis: {
              tickAmount: manyPoints ? 6 : undefined,
              labels: {
                rotate: manyPoints ? -60 : -45,
                hideOverlappingLabels: true,
                style: {
                  fontSize: manyPoints ? "8px" : "10px",
                },
              },
            },
          },
        },
        {
          breakpoint: 576,
          options: {
            chart: { height: 230 },
            xaxis: {
              tickAmount: manyPoints ? 4 : undefined,
              labels: {
                rotate: manyPoints ? -75 : -60,
                style: {
                  fontSize: manyPoints ? "7px" : "8px",
                },
              },
            },
          },
        },
      ],
    }),
    [xCategories, manyPoints, colors, isDark, unitFormatters]
  );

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

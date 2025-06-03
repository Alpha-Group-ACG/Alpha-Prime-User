import React from "react";
import ReactApexCharts from "react-apexcharts";
import { Empty } from "antd";
import "./CurveGraph.scss";
import { useTheme } from "../../../Context/ThemeContext";

const CurveGraph = ({ series, categories, graphType, barType = "area" }) => {
  const { darkMode } = useTheme();
  const isDark = darkMode === "dark-mode";

  const hasData =
    Array.isArray(series) &&
    series.length > 0 &&
    series[0]?.data?.some((value) => value !== null && value !== undefined);

  const options = {
    chart: {
      type: "area",
      stacked: false,
      toolbar: { show: false },
      background: "transparent",
      zoom: { enabled: false },
      animations: {
        enabled: true,
        easing: "easeinout",
        speed: 800,
      },
    },
    dataLabels: { enabled: false },
    stroke: {
      width: 2,
      curve: "smooth",
      lineCap: "round",
    },
    fill: {
      type: "gradient",
      gradient: {
        shade: "light",
        type: "vertical",
        shadeIntensity: 0,
        inverseColors: false,
        opacityFrom: 0.4,
        opacityTo: 0,
        stops: [0, 100],
        colorStops: [
          {
            offset: 0,
            color: isDark ? "#B38A2B" : "#6E4E02",
            opacity: 0.4,
          },
          {
            offset: 100,
            color: isDark ? "#B38A2B" : "#6E4E02",
            opacity: 0,
          },
        ],
      },
    },
    colors: isDark ? ["#B38A2B"] : ["#6E4E02"],
    grid: {
      show: true,
      borderColor: isDark ? "#262626" : "#B2B2B2",
      padding: { top: 0, bottom: 0, left: 30, right: 0 },
    },
    xaxis: {
      categories: categories || [],
      axisBorder: {
        show: true,
        color: isDark ? "#262626" : "#d0d0d0",
      },
      axisTicks: { show: false },
      labels: {
        style: {
          colors: isDark ? "#9E9A90" : "#5C5A55",
          fontFamily: "TT Norms Pro Regular",
          fontSize: "14px",
          fontWeight: 500,
        },
        rotate: -45,
      },
    },
    yaxis: {
      tickAmount: 5,
      axisBorder: { show: false },
      labels: {
        formatter: (val) =>
          series[0]?.name === "Balance" ? Math.round(val) : val,
        style: {
          colors: isDark ? "#9E9A90" : "#5C5A55",
          fontFamily: "TT Norms Pro Regular",
          fontSize: "14px",
          fontWeight: 500,
        },
      },
    },
    tooltip: {
      enabled: true,
      theme: isDark ? "dark" : "light",
      style: {
        fontSize: "13px",
        fontFamily: "Nunito Sans",
      },
      custom: function ({ series, seriesIndex, dataPointIndex }) {
        const value = series[seriesIndex][dataPointIndex];

        const bgColor = isDark ? "#B38A2B" : "#6E4E02";
        return `
          <div style="
            height: 42px;
            padding: 4px 11px;
            border-radius: 4px;
            background: ${bgColor};
          ">
            <div style="
              color: white;
              font-family: TT Norms Pro Regular;
              font-size: 12px;
              font-weight: 400;
            "><strong>${graphType}</strong></div>
            <div style="
              color: white;
              font-family: TT Norms Pro Regular;
              font-size: 12px;
              font-weight: 700;
            ">$ ${value}</div>
          </div>
        `;
      },
    },
    responsive: [
      {
        breakpoint: 768,
        options: {
          chart: { height: 250 },
          xaxis: {
            labels: { style: { fontSize: "12px" }, rotate: -45 },
            title: { style: { fontSize: "12px" } },
          },
          yaxis: {
            labels: { style: { fontSize: "12px" } },
            title: { style: { fontSize: "12px" } },
          },
        },
      },
    ],
  };

  return (
    <div style={{ width: "100%", height: "100%" }}>
      {hasData ? (
        <ReactApexCharts
          key={darkMode}
          options={options}
          series={series}
          type={barType}
          height={250}
          width="100%"
        />
      ) : (
        <div
          className="no-data-message"
          style={{
            height: "330px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "18px",
            color: isDark ? "#fff" : "#000",
            background: "transparent",
            borderRadius: "8px",
          }}
        >
          <Empty
            description={
              <span style={{ color: isDark ? "#fff" : "#000" }}>
                No Data Available
              </span>
            }
          />
        </div>
      )}
    </div>
  );
};

export default CurveGraph;

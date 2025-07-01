import React from "react";
import ReactApexCharts from "react-apexcharts";
import { Empty } from "antd";
import "./CurveGraph.scss";
import { useTheme } from "../../../Context/ThemeContext";
import { FormatUSD } from "../../../utils/helpers/string";

const CurveGraph = ({
  series,
  categories,
  graphType,
  barType = "area",
  height = 250,
}) => {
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
    legend: {
      show: false,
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
      y: {
        formatter: (val) => {
          const absVal = Math.abs(val).toFixed(2);
          return val < 0 ? `-$${absVal}` : `${absVal}`;
        },
        title: {
          formatter: (_, { series, seriesIndex, dataPointIndex, w }) => {
            const seriesName = w.globals.initialSeries[seriesIndex]?.name;
            const value = series[seriesIndex][dataPointIndex];
    
            if (seriesName === "No. of Trades") {
              return "Trades:";
            }
    
            if (seriesName === "Balance") {
              return "Balance:";
            }
    
            if (seriesName === "win") {
              return "Win:";
            }
    
            if (seriesName === "Loss") {
              return "Loss:";
            }
    
            // Fallback if none of the above matches
            return value >= 0 ? "Profit:" : "Loss:";
          },
        },
      },
    },
    
    

    responsive: [
      {
        breakpoint: 768,
        options: {
          chart: { height },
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
          height={height}
          width="100%"
        />
      ) : (
        <div
          className="no-data-message"
          style={{
            height: `${height}px`,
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

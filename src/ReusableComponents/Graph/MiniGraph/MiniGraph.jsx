import React from "react";
import Chart from "react-apexcharts";
import { useTheme } from "../../../Context/ThemeContext";

const MiniGraph = ({
  data = [],
  height = 24,
  width = 67,
  strokeColor, // optional override
}) => {
  const { darkMode } = useTheme();
  const isDark = darkMode === "dark-mode";

  const color = strokeColor || (isDark ? "#B38A2B" : "#6E4E02");

  const series = [
    {
      name: "Value",
      data: data,
    },
  ];

  const options = {
    chart: {
      type: "area",
      sparkline: {
        enabled: true,
      },
      background: "transparent",
    },
    stroke: {
      curve: "smooth",
      width: 2,
      colors: [color],
    },
    fill: {
      type: "gradient",
      gradient: {
        shadeIntensity: 1,
        opacityFrom: 0.4,
        opacityTo: 0,
        stops: [0, 100],
        colorStops: [
          {
            offset: 0,
            color: color,
            opacity: 0.4,
          },
          {
            offset: 100,
            color: color,
            opacity: 0,
          },
        ],
      },
    },
    tooltip: {
      enabled: false,
    },
  };

  return (
    <Chart
      options={options}
      series={series}
      type="area"
      height={height}
      width={width}
    />
  );
};

export default MiniGraph;

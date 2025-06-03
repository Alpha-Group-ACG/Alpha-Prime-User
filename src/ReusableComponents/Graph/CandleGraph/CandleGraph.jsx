import ReactApexCharts from "react-apexcharts";
import { Empty } from "antd";
import { useTheme } from "../../../Context/ThemeContext";

function CandleGraph({ data, graphType, dataSymbol, title, ...props }) {
  const { darkMode } = useTheme();
  const isDark = darkMode === "dark-mode" || darkMode === undefined;

  const defaultData = { data: [], time: [] };
  const chartData = data && data.data && data.time ? data : defaultData;
  const seriesData = Array.isArray(chartData.data) ? chartData.data : [];

  const options = {
    chart: {
      type: "bar",
      height: 350,
      toolbar: { show: false },
      background: "transparent",
      animations: {
        enabled: true,
        easing: "easeinout",
        speed: 800,
      },
    },
    series: [
      {
        name: graphType,
        data: seriesData,
      },
    ],
    tooltip: {
      enabled: true,
      style: {
        fontSize: "13px",
        fontFamily: "Nunito Sans",
      },
      custom: function ({ series, seriesIndex, dataPointIndex, w }) {
        const value = series[seriesIndex][dataPointIndex];
        const label = w.globals.labels[dataPointIndex];
        const bgColor = isDark ? "#B38A2B" : "#6E4E02";
        return `
          <div style="
            padding: 8px 12px;
            border-radius: 4px;
            background: ${bgColor};
            color: white;
            font-family: Nunito Sans;
            font-size: 13px;
          ">
            <div><strong>${label}</strong></div>
            <div>Value: ${value}</div>
          </div>
        `;
      },
    },
    grid: {
      show: true,
      borderColor: isDark ? "#262626" : "#B2B2B2",
      xaxis: { lines: { show: false } },
      yaxis: { lines: { show: true } },
    },
    plotOptions: {
      bar: {
        columnWidth: "30%",
        borderRadius: 0,
        distributed: false,
      },
    },
    stroke: {
      show: true,
      width: 2,
      colors: [isDark ? "#B38A2B" : "#6E4E02"],
    },
    fill: {
      type: "gradient",
      gradient: {
        type: "vertical",
        gradientToColors: undefined,
        stops: [0, 100],
        colorStops: [
          {
            offset: 0,
            color: isDark ? "#B38A2B" : "#6E4E02",
            opacity: 0.5,
          },
          {
            offset: 100,
            color: isDark ? "#B38A2B" : "#6E4E02",
            opacity: 0,
          },
        ],
      },
    },
    dataLabels: { enabled: false },
    yaxis: {
      axisBorder: { show: false },
      tickAmount: 5,
      labels: {
        formatter: (y) => {
          if (isNaN(y) || y === undefined || y === null) return "";
          const value = y.toFixed(0);
          if (dataSymbol === "percentage") return value + "%";
          if (dataSymbol === "count") return value + " Count";
          return value;
        },
        style: {
          colors: isDark ? "#9E9A90" : "#5C5A55",
          fontFamily: "Nunito Sans",
          fontSize: "14px",
          fontWeight: 400,
        },
      },
    },
    xaxis: {
      axisBorder: {
        show: true,
        color: isDark ? "#262626" : "#B2B2B2",
        height: 1,
      },
      axisTicks: { show: false },
      type: "category",
      categories: Array.isArray(chartData.time) ? chartData.time : [],
      labels: {
        rotate: -45,
        style: {
          colors: isDark ? "#9E9A90" : "#5C5A55",
          fontFamily: "Nunito Sans",
          fontSize: "14px",
          fontWeight: 400,
        },
      },
      title: {
        text: title,
        style: {
          color: isDark ? "#9E9A90" : "#5C5A55",
          fontFamily: "Manrope, sans-serif",
          fontSize: "14px",
          fontWeight: 400,
        },
      },
    },
    annotations: {
      yaxis: [
        {
          y: 0,
          borderWidth: 0,
          label: { show: false },
        },
      ],
    },
  };

  return (
    <div
      className="chart-wrapper"
      style={{ width: "100%", height: "100%" }}
      {...props}
    >
      {seriesData.length > 0 ? (
        <ReactApexCharts
          key={darkMode}
          options={options}
          series={options.series}
          type="bar"
          height="100%"
          width="100%"
        />
      ) : (
        <div
          className="no-data-message"
          style={{
            height: "100%",
            minHeight: "250px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "18px",
            color: isDark ? "#fff" : "#000",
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
}

export default CandleGraph;

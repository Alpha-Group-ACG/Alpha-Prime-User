import ReactApexCharts from "react-apexcharts";
import { Empty } from "antd";
import { FormatUSD } from "../../../utils/helpers/string";

function CandleGraph({ data, graphType, dataSymbol, title, ...props }) {
  const defaultData = { data: [], time: [] };
  const chartData = data && data.data && data.time ? data : defaultData;

  const seriesData = Array.isArray(chartData.data) ? chartData.data : [];

  const options = {
    series: [
      {
        name: graphType,
        data: seriesData,
      },
    ],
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
    tooltip: {
      enabled: true,
      style: {
        fontSize: "13px",
        fontFamily: "Nunito Sans",
      },
      //   theme: "dark", // Required to override with dark background
      custom: function ({ series, seriesIndex, dataPointIndex, w }) {
        const value = series[seriesIndex][dataPointIndex];
        const label = w.globals.labels[dataPointIndex];

        return `
            <div style="
              padding: 8px 12px;
              border-radius: 4px;
              background: var(--Brand, #B38A2B);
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
      borderColor: "#cfd0cb",
      xaxis: { lines: { show: false } },
      yaxis: { lines: { show: true } },
    },
    plotOptions: {
      bar: {
        columnWidth: "30%",
        colors: {
          ranges: [
            { from: -Infinity, to: 0, color: "#ff4d4f" },
            { from: 0, to: Infinity, color: "#4bb390" },
          ],
        },
      },
    },
    stroke: {
      show: true,
      width: 5,
      colors: ["#B38A2B"],
    },
    fill: {
      type: "gradient",
      gradient: {
        shade: "light",
        type: "vertical",
        shadeIntensity: 0.7,
        opacityFrom: 0.5,
        opacityTo: 0.1,
        stops: [0, 100],
        colorStops: [
          { offset: 0, color: "#B38A2B", opacity: 0.5 },
          { offset: 100, color: "#B38A2B", opacity: 0.1 },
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
          return value; // 👈 No $ for "amount"
        },

        style: {
          colors: "#9E9A90",
          fontFamily: "Nunito Sans",
          fontSize: "14px",
          fontWeight: 400,
        },
      },
      //   title: {
      //     // text: "Amount ($)",
      //     style: {
      //       color: "#b0b0b0",
      //       fontFamily: "Manrope, sans-serif",
      //       fontSize: "14px",
      //       fontWeight: 400,
      //     },
      //   },
    },
    xaxis: {
      axisBorder: {
        show: true, // Must be true to show the line
        color: "var(--Stroke, #2F2820)", // <-- ✅ Your desired color
        height: 1, // <-- ✅ Thickness of the line
        width: "100%",
        offsetX: 0,
        offsetY: 0,
      },
      categories: Array.isArray(chartData.time) ? chartData.time : [],
      axisTicks: {
        show: false, // ❌ Removes the small vertical ticks
      },
      type: "category",
      categories: Array.isArray(chartData.time) ? chartData.time : [],
      labels: {
        rotate: -45,
        style: {
          colors: "#9E9A90",
          fontFamily: "Nunito Sans",
          fontSize: "14px",
          fontWeight: 400,
        },
      },
      title: {
        text: title,
        style: {
          color: "#9E9A90",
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
          borderColor: "",
          borderWidth: 0.6,
          label: {
            borderColor: "#0e0a00",
            style: { color: "#9E9A90", background: "transparent     " },
          },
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
          options={options}
          series={options.series}
          type="bar"
          height="100%"
          width="100%" // ✅ Add this line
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
            color: "#fff",
          }}
        >
          <Empty
            description={
              <span style={{ color: "#fff" }}>No Data Available</span>
            }
          />
        </div>
      )}
    </div>
  );
}

export default CandleGraph;

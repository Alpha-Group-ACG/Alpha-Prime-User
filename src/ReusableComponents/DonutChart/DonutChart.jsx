import React from "react";
import Chart from "react-apexcharts";

const DonutChart = () => {
  const series = [10, 15, 30, 10, 20, 15]; // sample data (percentages)
  const labels = [
    "ES (s&p 500)",
    "NQ (nasdaq)",
    "GC (gold)",
    "CL (oil)",
    "6E (eurusd)",
    "SL (Silver)",
  ];

  const options = {
    chart: {
      type: "donut",
    },
    labels,
    legend: {
      show: true,
      position: "bottom",
      horizontalAlign: "center",
      markers: {
        radius: 12,
      },
      labels: {
        colors: "#fff", // for dark mode
      },
    },
    dataLabels: {
      enabled: true,
      formatter: (val) => `${val.toFixed(0)}%`,
      style: {
        fontSize: "14px",
        colors: ["#fff"],
      },
    },
    tooltip: {
      enabled: true,
      theme: "dark",
    },
    colors: ["#FFD966", "#EF476F", "#3A86FF", "#9D4EDD", "#7209B7", "#80ed99"],
    plotOptions: {
      pie: {
        donut: {
          size: "70%",
          labels: {
            show: true,
            name: {
              show: true,
              fontSize: "18px",
              fontWeight: 600,
              color: "#fff",
              offsetY: -10,
            },
            value: {
              show: false,
            },
            total: {
              show: true,
              label: "GC (Gold)",
              fontSize: "16px",
              fontWeight: 500,
              color: "#fff",
            },
          },
        },
      },
    },
    stroke: {
      show: false,
    },
    theme: {
      mode: "dark",
    },
  };

  return (
    <div style={{ maxWidth: 300, margin: "0 auto" }}>
      <Chart options={options} series={series} type="donut" height={300} />
    </div>
  );
};

export default DonutChart;

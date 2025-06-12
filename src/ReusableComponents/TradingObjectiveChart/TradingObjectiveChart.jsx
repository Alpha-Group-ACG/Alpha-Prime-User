import React, { useEffect, useState } from "react";
import ReactApexChart from "react-apexcharts";
import "./TradingObjectiveChart.scss";
import SegmentedControl from "../SegmentedControl/SegmentedControl";
import { useTheme } from "../../Context/ThemeContext";
import BorderButton from "../../ReusableComponents/Button/BorderButton/BorderButton";
import { cleanObject } from "../../utils/helpers/string";
import { useSelector } from "react-redux";
import { getBalanceEquity } from "../../utils/apis/metrics";

const TradingObjectiveChart = () => {
  const { darkMode } = useTheme();
  const isDark = darkMode === "dark-mode";

  const [selectedSegment, setSelectedSegment] = useState("Profit");

  const { idToken } = useSelector((state) => state.auth);
  const [isLoading, setIsLoading] = useState(false);
  const [balanceEquity, setBalanceEquity] = useState([]); // ← start as an array

  const fetchBalanceEquity = async () => {
    try {
      setIsLoading(true);
      const userData = await getBalanceEquity(idToken, "292652");
      setBalanceEquity(userData?.data || []);
      console.log(userData?.data, "acountmetrics metrics");
    } catch (error) {
      console.error("Error fetching account metrics", error);
      setBalanceEquity([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchBalanceEquity();
  }, []);

  console.log(balanceEquity, "bababababbab");

  const balanceData = Array.isArray(balanceEquity)
    ? balanceEquity.map((item) => item.balance)
    : [];

  const equityData = Array.isArray(balanceEquity)
    ? balanceEquity.map((item) => item.equity)
    : [];

  const timeLabels = Array.isArray(balanceEquity)
    ? balanceEquity.map((item) =>
        new Date(item.time).toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "short",
        })
      )
    : [];

  // const balanceCategories = [
  //   "Feb 2",
  //   "Feb 8",
  //   "Feb 9",
  //   "Feb 10",
  //   "Feb 23",
  //   "Mar 1",
  //   "Mar 7",
  //   "Mar 15",
  //   "Mar 17",
  //   "Mar 26",
  //   "Apr 2",
  //   "Apr 7",
  //   "Apr 8",
  //   "Apr 10",
  // ];

  // const balanceSeries = [
  //   {
  //     name: "Balance",
  //     data: [
  //       79000, 80000, 83000, 79000, 77000, 75000, 72000, 71000, 75000, 76000,
  //       78000, 76000, 75000, 79000,
  //     ],
  //   },
  //   {
  //     name: "Equity",
  //     data: [
  //       75000, 76000, 78000, 76000, 75000, 79000, 82000, 80000, 79000, 80000,
  //       83000, 79000, 80000, 82000,
  //     ],
  //   },
  // ];

  const balanceSeries = [
    {
      name: "Balance",
      data: balanceData,
    },
    {
      name: "Equity",
      data: equityData,
    },
  ];

  const balanceCategories = timeLabels;

  const allValues = [...balanceData, ...equityData].filter(
    (val) => typeof val === "number"
  );

  const minY = Math.min(...allValues);
  const maxY = Math.max(...allValues);

  const buffer = 5000;
  const dynamicMin = Math.floor((minY - buffer) / 1000) * 1000;
  const dynamicMax = Math.ceil((maxY + buffer) / 1000) * 1000;

  // const balanceOptions = {
  //   chart: {
  //     type: "area",
  //     background: "transparent",
  //     toolbar: { show: false },
  //   },
  //   colors: ["#6c5ce7", "#e17055"],
  //   dataLabels: { enabled: false },
  //   stroke: {
  //     curve: "stepline",
  //     width: 2,
  //   },
  //   fill: {
  //     type: "gradient",
  //     gradient: {
  //       shadeIntensity: 1,
  //       inverseColors: false,
  //       opacityFrom: 0.6,
  //       opacityTo: 0.1,
  //       stops: [0, 90, 100],
  //     },
  //   },
  //   xaxis: {
  //     categories: balanceCategories,
  //     labels: {
  //       style: {
  //         colors: isDark ? "#ccc" : "#000",
  //         fontSize: "12px",
  //       },
  //     },
  //     axisTicks: {
  //       show: false,
  //     },
  //     axisBorder: {
  //       color: isDark ? "#fff" : "#39393d",
  //     },
  //   },
  //   yaxis: {
  //     min: 40000,
  //     max: 90000,
  //     tickAmount: 7,
  //     labels: {
  //       formatter: (val) => `$${(val / 1000).toFixed(0)}K`,
  //       style: {
  //         colors: isDark ? "#ccc" : "#000",
  //         fontSize: "12px",
  //       },
  //     },
  //   },
  //   tooltip: {
  //     x: { show: true },
  //   },
  //   legend: {
  //     show: false,
  //   },
  //   grid: {
  //     borderColor: isDark ? "#17150f" : "#a8a8a8",
  //   },
  // };

  const balanceOptions = {
    chart: {
      type: "area",
      background: "transparent",
      toolbar: { show: false },
    },
    animations: {
      enabled: true,
      easing: "easeinout",
      speed: 800,
      animateGradually: {
        enabled: true,
        delay: 150,
      },
      dynamicAnimation: {
        enabled: true,
        speed: 350,
      },
    },
    colors: ["#6c5ce7", "#e17055"],
    dataLabels: { enabled: false },
    stroke: {
      curve: "stepline",
      width: 2,
    },
    fill: {
      type: "gradient",
      gradient: {
        shadeIntensity: 1,
        inverseColors: false,
        opacityFrom: 0.6,
        opacityTo: 0.1,
        stops: [0, 90, 100],
      },
    },
    xaxis: {
      categories: balanceCategories,
      labels: {
        style: {
          colors: isDark ? "#ccc" : "#000",
          fontSize: "12px",
        },
      },
      axisTicks: {
        show: false,
      },
      axisBorder: {
        color: isDark ? "#fff" : "#39393d",
      },
    },
    yaxis: {
      min: dynamicMin,
      max: dynamicMax,
      tickAmount: 7,
      labels: {
        formatter: (val) => `$${(val / 1000).toFixed(0)}K`,
        style: {
          colors: isDark ? "#ccc" : "#000",
          fontSize: "12px",
        },
      },
    },
    tooltip: {
      x: { show: true },
    },
    legend: {
      show: false,
    },
    grid: {
      borderColor: isDark ? "#17150f" : "#a8a8a8",
    },
  };

  const profitCategories = [
    "Feb 2",
    "Feb 8",
    "Feb 9",
    "Feb 10",
    "Feb 23",
    "Mar 1",
    "Mar 7",
    "Mar 15",
    "Mar 17",
    "Mar 26",
    "Apr 2",
    "Apr 7",
    "Apr 8",
    "Apr 10",
  ];

  const profitSeries = [
    {
      name: "Profit",
      data: [
        79000, 73000, 78000, 72000, 76000, 83000, 74000, 79000, 77000, 72000,
        78000, 80000, 72000, 76000,
      ],
    },
  ];

  const profitOptions = {
    chart: {
      type: "bar",
      background: "transparent",
      toolbar: { show: false },
    },
    animations: {
      enabled: true,
      easing: "easeinout",
      speed: 800,
      animateGradually: {
        enabled: true,
        delay: 150,
      },
      dynamicAnimation: {
        enabled: true,
        speed: 350,
      },
    },
    plotOptions: {
      bar: {
        borderRadius: 4,
        horizontal: false,
        columnWidth: "50%",
        distributed: false,
      },
    },
    dataLabels: { enabled: false },
    xaxis: {
      categories: profitCategories,
      labels: {
        style: {
          colors: isDark ? "#ccc" : "#000",
          fontSize: "12px",
        },
      },
      axisTicks: { show: false },
      axisBorder: {
        color: isDark ? "#fff" : "#39393d",
      },
    },
    yaxis: {
      min: 0, // <<✅ Make sure this is set to 0
      max: 84000,
      tickAmount: 7,
      labels: {
        formatter: (val) => `$${(val / 1000).toFixed(0)}K`,
        style: {
          colors: isDark ? "#ccc" : "#000",
          fontSize: "12px",
        },
      },
    },
    plotOptions: {
      bar: {
        borderRadius: 4,
        borderRadiusApplication: "end", // ✅ Only top of vertical bars
        borderRadiusWhenStacked: "last", // optional, if stacked
        columnWidth: "50%",
      },
    },
    tooltip: {
      y: {
        formatter: (val) =>
          `$${val.toLocaleString(undefined, { minimumFractionDigits: 2 })}`,
        title: {
          formatter: () => "Profit:",
        },
      },
    },
    fill: {
      type: "solid", // ✅ Solid fill only
    },
    colors: ["#9A721A"], // ✅ Solid gold color
    grid: {
      borderColor: isDark ? "#17150f" : "#a8a8a8",
    },
    legend: {
      show: false,
    },
  };

  return (
    <div className="trading-objective-chart">
      <div className="heading">
        <p className="head-line">Trading Objective</p>
        <BorderButton text="02/02/2024 - 10/04/2024" controlHeight={38} />
      </div>
      <div className="legend-and-segmented">
        <SegmentedControl
          options={["Profit", "Balance"]}
          defaultValue="Profit"
          innerWidth="1000px"
          onChange={(val) => setSelectedSegment(val)}
          // borderRadiusSM={6}
          newClassName="round"
          className="lsb-segmented"
        />
        {selectedSegment === "Profit" && (
          <div className="custom-legend">
            <div className="legend-item">
              <span className="legend-color balance"></span>
              <span className="legend-label">Balance</span>
            </div>
            <div className="line"></div>
            <div className="legend-item">
              <span className="legend-color equity"></span>
              <span className="legend-label">Equity</span>
            </div>
          </div>
        )}
      </div>

      {isLoading ? (
        <div className="chart-loader">Loading...</div>
      ) : (
        <ReactApexChart
          options={
            selectedSegment === "Profit" ? balanceOptions : profitOptions
          }
          series={selectedSegment === "Profit" ? balanceSeries : profitSeries}
          type={selectedSegment === "Profit" ? "area" : "bar"}
          height={260}
        />
      )}
    </div>
  );
};

export default TradingObjectiveChart;

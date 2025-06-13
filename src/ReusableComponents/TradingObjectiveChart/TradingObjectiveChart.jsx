import React, { useEffect, useState } from "react";
import ReactApexChart from "react-apexcharts";
import "./TradingObjectiveChart.scss";
import SegmentedControl from "../SegmentedControl/SegmentedControl";
import { useTheme } from "../../Context/ThemeContext";
import BorderButton from "../../ReusableComponents/Button/BorderButton/BorderButton";
import { useSelector } from "react-redux";
import { getBalanceEquity } from "../../utils/apis/metrics";

const TradingObjectiveChart = () => {
  const { darkMode } = useTheme();
  const isDark = darkMode === "dark-mode";

  const [selectedSegment, setSelectedSegment] = useState("Profit");
  const [activeSeries, setActiveSeries] = useState({
    Balance: true,
    Equity: true,
  });

  const { idToken } = useSelector((state) => state.auth);
  const [isLoading, setIsLoading] = useState(false);
  const [balanceEquity, setBalanceEquity] = useState([]);

  const fetchBalanceEquity = async () => {
    try {
      setIsLoading(true);
      const userData = await getBalanceEquity(idToken, "292652");
      setBalanceEquity(userData?.data || []);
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

  const filteredBalanceSeries = balanceSeries.filter((s) => activeSeries[s.name]);

  const balanceCategories = timeLabels;
  const allValues = [...balanceData, ...equityData].filter((val) => typeof val === "number");
  const minY = Math.min(...allValues);
  const maxY = Math.max(...allValues);
  const buffer = 5000;
  const dynamicMin = Math.floor((minY - buffer) / 1000) * 1000;
  const dynamicMax = Math.ceil((maxY + buffer) / 1000) * 1000;

  const toggleSeries = (seriesName) => {
    setActiveSeries((prev) => {
      const onlyThisActive = prev[seriesName] && Object.values(prev).filter(Boolean).length === 1;
      const allInactive = !prev.Balance && !prev.Equity;

      return {
        Balance:
          onlyThisActive || allInactive
            ? true
            : seriesName === "Balance"
            ? !prev.Balance
            : prev.Balance,
        Equity:
          onlyThisActive || allInactive
            ? true
            : seriesName === "Equity"
            ? !prev.Equity
            : prev.Equity,
      };
    });
  };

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
    "Feb 2", "Feb 8", "Feb 9", "Feb 10", "Feb 23",
    "Mar 1", "Mar 7", "Mar 15", "Mar 17", "Mar 26",
    "Apr 2", "Apr 7", "Apr 8", "Apr 10"
  ];

  const profitSeries = [
    {
      name: "Profit",
      data: [
        79000, 73000, 78000, 72000, 76000, 83000,
        74000, 79000, 77000, 72000, 78000, 80000,
        72000, 76000,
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
        borderRadiusApplication: "end",
        borderRadiusWhenStacked: "last",
        columnWidth: "50%",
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
      min: 0,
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
      type: "solid",
    },
    colors: ["#9A721A"],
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
          newClassName="round"
          className="lsb-segmented"
        />
        {selectedSegment === "Profit" && (
          <div className="custom-legend">
            <div
              className={`legend-item ${activeSeries.Balance ? "" : "inactive"}`}
              onClick={() => toggleSeries("Balance")}
            >
              <span className="legend-color balance"></span>
              <span className="legend-label">Balance</span>
            </div>
            <div className="line"></div>
            <div
              className={`legend-item ${activeSeries.Equity ? "" : "inactive"}`}
              onClick={() => toggleSeries("Equity")}
            >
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
          options={selectedSegment === "Profit" ? balanceOptions : profitOptions}
          series={selectedSegment === "Profit" ? filteredBalanceSeries : profitSeries}
          type={selectedSegment === "Profit" ? "area" : "bar"}
          height={260}
        />
      )}
    </div>
  );
};

export default TradingObjectiveChart;

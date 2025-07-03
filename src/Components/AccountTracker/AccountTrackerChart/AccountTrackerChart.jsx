import React, { useState } from "react";
import ReactApexChart from "react-apexcharts";
import "./AccountTrackerChart.scss";
import { useTheme } from "../../../Context/ThemeContext";
import BorderButton from "../../../ReusableComponents/Button/BorderButton/BorderButton";
import SegmentedControl from "../../../ReusableComponents/SegmentedControl/SegmentedControl";
import { Dropdown, Flex, Switch, Spin } from "antd";
import { ReactComponent as DownArrow } from "../../../Assets/Icons/DownArrow.svg";
import RangeSelectorCalendar from "../../../ReusableComponents/RangeSelectorCalendar/RangeSelectorCalendar";
import moment from "moment";

const AccountTrackerChart = ({
  performanceChart,
  setPerformanceParams,
  loading = false,
}) => {
  const { darkMode } = useTheme();
  const isDark = darkMode === "dark-mode";

  // ✅ State with localStorage persistence
  const [action, setAction] = useState(() => {
    return localStorage.getItem("account_tracker_benchmark") || "Dow Jones";
  });

  const [timeRange, setTimeRange] = useState(() => {
    return localStorage.getItem("account_tracker_time_range") || "1M";
  });
  console.log(performanceChart, "performanceChart");

  const [visibleSeries, setVisibleSeries] = useState({
    "Portfolio Performance": true,
    Equity: true,
  });

  const toggleSeriesVisibility = (seriesName) => {
    setVisibleSeries((prev) => ({
      ...prev,
      [seriesName]: !prev[seriesName],
    }));
  };

  const items = [
    {
      key: "1",
      label: "Dow Jones",
      className: action === "Dow Jones" ? "active-menu-item" : "",
    },
    {
      key: "2",
      label: "S&P 500",
      className: action === "S&P 500" ? "active-menu-item" : "",
    },
    {
      key: "3",
      label: "NQ (nasdaq)",
      className: action === "NQ (nasdaq)" ? "active-menu-item" : "",
    },
  ];

  const handleMenuClick = (info) => {
    const selectedItem = items.find((item) => item.key === info.key);
    if (selectedItem) {
      setAction(selectedItem.label);
      localStorage.setItem("account_tracker_benchmark", selectedItem.label);
    }
  };

  // Extract dates and values from performanceChart
  const pnlDates = Object.keys(performanceChart?.pnl_by_date || {});
  const pnlValues = Object.values(performanceChart?.pnl_by_date || {});

  // Use pnlDates as balanceCategories for the x-axis
  const balanceCategories = pnlDates;

  const fullSeries = [
    {
      name: "Portfolio Performance",
      data: pnlValues,
    },
  ];

  const balanceSeries = fullSeries.filter((s) => visibleSeries[s.name]);

  const balanceOptions = {
    chart: {
      type: "area",
      background: "transparent",
      toolbar: { show: false },
    },
    colors: ["#6c5ce7", "#e17055"],
    dataLabels: { enabled: false },
    stroke: { curve: "smooth", width: 2 },
    fill: {
      type: "gradient",
      gradient: {
        shadeIntensity: 1,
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
      axisTicks: { show: false },
      axisBorder: { color: isDark ? "#fff" : "#39393d" },
    },
    yaxis: {
      min: 70000,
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
      x: { show: true },
      y: {
        formatter: (val) => {
          const absVal = Math.abs(val);
          const formatted = `$${(absVal / 1000).toFixed(0)}K`;
          return val < 0 ? `-${formatted}` : formatted;
        },
      },
    },
    legend: { show: false },
    grid: {
      borderColor: isDark ? "#17150f" : "#a8a8a8",
    },
  };
  const handleDateChange = (start, end) => {
    console.log(start, end, "handleDateChange");
    const formattedStart = start ? moment(start).format("YYYY-MM-DD") : "";
    const formattedEnd = end ? moment(end).format("YYYY-MM-DD") : "";

    setPerformanceParams((prev) => ({
      ...prev,
      to: formattedStart,
      from: formattedEnd,
    }));
  };

  return (
    <div
      className="account-tracker-chart"
      style={{ position: "relative", minHeight: 300 }}
    >
      <div className="heading">
        <p className="head-line">Performance</p>
        <Flex className="button-and-switch">
          <RangeSelectorCalendar onDateChange={handleDateChange} />{" "}
          {/* <Flex className="switch-container">
            <p>v/s benchmark</p>
            <Switch defaultChecked />
          </Flex> */}
        </Flex>
      </div>
      {loading ? (
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: 300,
          }}
        >
          <Spin size="large" />
        </div>
      ) : (
        <>
          <div className="legend-and-segmented">
            <SegmentedControl
              options={["1M", "3M", "6M", "1Y", "2Y", "3Y", "5Y"]}
              value={timeRange}
              onChange={(val) => {
                setPerformanceParams((pre) => ({ ...pre, range: val }));
              }}
              breakpoint={470}
              newClassName="round"
              className="lsb-segmented"
            />

            <div className="legends-and-dropdown">
              <div className="custom-legends">
                <div
                  className={`legend-item ${
                    visibleSeries["Portfolio Performance"] ? "" : "inactive"
                  }`}
                  onClick={() =>
                    toggleSeriesVisibility("Portfolio Performance")
                  }
                >
                  <span className="legend-color balance"></span>
                  <span className="legend-label">Your Portfolio</span>
                </div>
                <div className="line"></div>
                <div
                  className={`legend-item ${
                    visibleSeries.Equity ? "" : "inactive"
                  }`}
                  onClick={() => toggleSeriesVisibility("Equity")}
                >
                  <span className="legend-color equity"></span>
                  <span className="legend-label">{action}</span>
                </div>
              </div>

              <Dropdown
                menu={{ items, onClick: handleMenuClick }}
                placement="bottomRight"
                arrow
              >
                <a onClick={(e) => e.preventDefault()}>
                  <Flex className="arrow-box">
                    <DownArrow />
                  </Flex>
                </a>
              </Dropdown>
            </div>
          </div>

          <ReactApexChart
            options={balanceOptions}
            series={balanceSeries}
            type="area"
            height={300}
          />
        </>
      )}
    </div>
  );
};

export default AccountTrackerChart;

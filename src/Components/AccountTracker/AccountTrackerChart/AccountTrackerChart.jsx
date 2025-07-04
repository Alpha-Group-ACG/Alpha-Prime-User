import { useState } from "react";
import ReactApexChart from "react-apexcharts";
import "./AccountTrackerChart.scss";
import { useTheme } from "../../../Context/ThemeContext";
import SegmentedControl from "../../../ReusableComponents/SegmentedControl/SegmentedControl";
import { Flex, Spin } from "antd";
import RangeSelectorCalendar from "../../../ReusableComponents/RangeSelectorCalendar/RangeSelectorCalendar";
import moment from "moment";
import dayjs from "dayjs";

const AccountTrackerChart = ({
  performanceChart,
  performanceParams,
  setPerformanceParams,
  loading = false,
}) => {
  const { darkMode } = useTheme();
  const isDark = darkMode === "dark-mode";

  const [calendarValue, setCalendarValue] = useState(null);

  const [action, setAction] = useState(() => {
    return localStorage.getItem("account_tracker_benchmark") || "Dow Jones";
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

  const handleDateChange = (start, end, rangeKey) => {
    // setCalendarValue(start && end ? [dayjs(start), dayjs(end)] : null);

    setCalendarValue(start && end ? [start, end] : null);

    // const formattedStart = start ? moment(start).format("YYYY-MM-DD") : "";
    // const formattedEnd = end ? moment(end).format("YYYY-MM-DD") : "";

    const formattedStart = start ? start.format("YYYY-MM-DD") : "";
    const formattedEnd = end ? end.format("YYYY-MM-DD") : "";

    console.log(
      "handleDateChange",
      start,
      end,
      setCalendarValue,
      formattedStart,
      formattedEnd
    );

    setPerformanceParams((prev) => ({
      ...prev,
      to: formattedStart,
      from: formattedEnd,
      range: rangeKey ?? null,
    }));
  };

  console.log(performanceChart?.range, "performanceChart.range");
  return (
    <div
      className="account-tracker-chart"
      style={{ position: "relative", minHeight: 300 }}
    >
      <div className="heading">
        <p className="head-line">Performance</p>
        <Flex className="button-and-switch">
          <RangeSelectorCalendar
            onDateChange={handleDateChange}
            value={calendarValue}
            activeKey={performanceParams?.range}
          />

          {/* <Flex className="switch-container">
            <p>v/s benchmark</p>
            <Switch defaultChecked />
          </Flex> */}
        </Flex>
      </div>

      <div className="legend-and-segmented">
        <SegmentedControl
          options={[
            { label: "All", value: null },
            { label: "1M", value: "1M" },
            { label: "3M", value: "3M" },
            { label: "6M", value: "6M" },
            { label: "1Y", value: "1Y" },
            { label: "2Y", value: "2Y" },
            { label: "3Y", value: "3Y" },
            { label: "5Y", value: "5Y" },
          ]}
          value={performanceParams?.range}
          onChange={(val) => {
            setPerformanceParams((pre) => ({ ...pre, range: val }));

            if (val) {
              const num = parseInt(val); // 1, 3, 6, 1, 2, 3, 5
              const unit = val.endsWith("M") ? "month" : "year";
              const start = dayjs().subtract(num, unit);
              const end = dayjs();
              setCalendarValue([start, end]);
            } else {
              setCalendarValue(null); // “All”
            }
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
              onClick={() => toggleSeriesVisibility("Portfolio Performance")}
            >
              <span className="legend-color balance"></span>
              <span className="legend-label">Your Portfolio</span>
            </div>
          </div>
        </div>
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

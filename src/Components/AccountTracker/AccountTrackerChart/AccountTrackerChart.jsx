import { useState, useMemo } from "react";
import ReactApexChart from "react-apexcharts";
import "./AccountTrackerChart.scss";
import { useTheme } from "../../../Context/ThemeContext";
import SegmentedControl from "../../../ReusableComponents/SegmentedControl/SegmentedControl";
import { Flex, Spin, Empty } from "antd";
import RangeSelectorCalendar from "../../../ReusableComponents/RangeSelectorCalendar/RangeSelectorCalendar";
import dayjs from "dayjs";
import { FormatUSD } from "../../../utils/helpers/string";

const AccountTrackerChart = ({
  performanceChart,
  performanceParams,
  setPerformanceParams,
  loading = false,
}) => {
  const { darkMode } = useTheme();
  const isDark = darkMode === "dark-mode";
  const [calendarValue, setCalendarValue] = useState(null);
  const [visibleSeries, setVisibleSeries] = useState({
    "Portfolio Performance": true,
  });

  // Preset ranges for quick selection
  const presets = useMemo(
    () => [
      { label: "1M", months: 1 },
      { label: "3M", months: 3 },
      { label: "6M", months: 6 },
      { label: "1Y", years: 1 },
      { label: "2Y", years: 2 },
      { label: "3Y", years: 3 },
      { label: "5Y", years: 5 },
    ],
    []
  );

  // Extract dates and values from performanceChart
  const pnlDates = useMemo(
    () => Object.keys(performanceChart?.pnl_by_date || {}),
    [performanceChart]
  );
  const pnlValues = useMemo(
    () => Object.values(performanceChart?.pnl_by_date || {}),
    [performanceChart]
  );
  const balanceCategories = pnlDates;

  // Calculate y-axis min/max dynamically
  const yAxisMinMax = useMemo(() => {
    if (!pnlValues.length) return { min: 0, max: 100 };
    const min = Math.min(...pnlValues);
    const max = Math.max(...pnlValues);
    // Add some padding
    const range = max - min;
    return {
      min: Math.floor(min - range * 0.05),
      max: Math.ceil(max + range * 0.05),
    };
  }, [pnlValues]);

  // Chart series, filtered by visibility
  const fullSeries = useMemo(
    () => [
      {
        name: "Portfolio Performance",
        data: pnlValues,
      },
    ],
    [pnlValues]
  );
  const balanceSeries = useMemo(
    () => fullSeries.filter((s) => visibleSeries[s.name]),
    [fullSeries, visibleSeries]
  );

  // Chart options
  const balanceOptions = useMemo(
    () => ({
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
        min: yAxisMinMax.min,
        max: yAxisMinMax.max,
        tickAmount: 7,
        labels: {
          formatter: (val) => FormatUSD(val),
          style: {
            colors: isDark ? "#ccc" : "#000",
            fontSize: "12px",
          },
        },
      },
      tooltip: {
        x: { show: true },
        y: {
          formatter: (val) => FormatUSD(val),
        },
      },
      legend: { show: false },
      grid: {
        borderColor: isDark ? "#17150f" : "#a8a8a8",
      },
    }),
    [balanceCategories, isDark, yAxisMinMax]
  );

  // Toggle visibility of chart series
  const toggleSeriesVisibility = (seriesName) => {
    setVisibleSeries((prev) => ({
      ...prev,
      [seriesName]: !prev[seriesName],
    }));
  };

  // Handle date range changes from calendar
  const handleDateChange = (start, end) => {
    if (start && end && start.isAfter(end)) {
      [start, end] = [end, start]; // swap if reversed
    }
    setCalendarValue(start && end ? [start, end] : null);
    const formattedStart = start ? start.format("YYYY-MM-DD") : "";
    const formattedEnd = end ? end.format("YYYY-MM-DD") : "";
    if (start && end) {
      const diffMonths = end.diff(start, "months", true);
      const diffYears = end.diff(start, "years", true);
      const matchedPreset = presets.find((p) => {
        if (p.months) {
          return Math.abs(diffMonths - p.months) < 0.1;
        }
        if (p.years) {
          return Math.abs(diffYears - p.years) < 0.03;
        }
        return false;
      });
      setPerformanceParams({
        from: formattedStart,
        to: formattedEnd,
        range: matchedPreset ? matchedPreset.label : "",
      });
    } else {
      setPerformanceParams({
        from: "",
        to: "",
        range: null,
      });
    }
  };

  // Handle segmented control changes
  const handleSegmentedChange = (val) => {
    setPerformanceParams({
      range: val,
      from: "",
      to: "",
    });
    if (val) {
      const num = parseInt(val);
      const unit = val.endsWith("M") ? "month" : "year";
      const start = dayjs().subtract(num, unit);
      const end = dayjs();
      setCalendarValue([start, end]);
    } else {
      setCalendarValue(null);
    }
  };

  // Render
  return (
    <div
      className="account-tracker-chart"
      style={{ position: "relative", minHeight: 300 }}
    >
      {/* Heading and Range Selector */}
      <div className="heading">
        <p className="head-line">Performance</p>
        <Flex className="button-and-switch">
          <RangeSelectorCalendar
            onDateChange={handleDateChange}
            value={calendarValue}
            activeKey={performanceParams?.range}
            aria-label="Select date range"
          />
        </Flex>
      </div>

      {/* Segmented Control and Legends */}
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
          onChange={handleSegmentedChange}
          breakpoint={470}
          newClassName="round"
          className="lsb-segmented"
          aria-label="Select performance range"
        />
        <div className="legends-and-dropdown">
          <div className="custom-legends">
            <div
              className={`legend-item ${
                visibleSeries["Portfolio Performance"] ? "" : "inactive"
              }`}
              onClick={() => toggleSeriesVisibility("Portfolio Performance")}
              aria-label="Toggle Portfolio Performance series"
              tabIndex={0}
              role="button"
              onKeyPress={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  toggleSeriesVisibility("Portfolio Performance");
                }
              }}
            >
              <span className="legend-color balance"></span>
              <span className="legend-label">Your Portfolio</span>
            </div>
          </div>
        </div>
      </div>

      {/* Chart or Loading/Empty State */}
      {loading ? (
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: 315,
          }}
        >
          <Spin size="large" />
        </div>
      ) : !pnlValues.length ? (
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: 315,
          }}
        >
          <Empty description="No performance data available" />
        </div>
      ) : (
        <ReactApexChart
          options={balanceOptions}
          series={balanceSeries}
          type="area"
          height={300}
        />
      )}
    </div>
  );
};

export default AccountTrackerChart;

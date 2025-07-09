import React, { useState } from "react";
import ReactApexChart from "react-apexcharts";
import "./TradingObjectiveChart.scss";
import SegmentedControl from "../SegmentedControl/SegmentedControl";
import { useTheme } from "../../Context/ThemeContext";
import RangeSelectorCalendar from "../RangeSelectorCalendar/RangeSelectorCalendar";
import { FormatUSD } from "../../utils/helpers/string";
import dayjs from "dayjs";
import isBetween from "dayjs/plugin/isBetween";

dayjs.extend(isBetween);

const TradingObjectiveChart = ({ balanceEquity, accountMetrics }) => {
  const { darkMode } = useTheme();
  const isDark = darkMode === "dark-mode";
  const ProfitChart = accountMetrics?.account_metrics?.profit_chart;

  const [calendarValue, setCalendarValue] = useState(null);
  const [dateFilter, setDateFilter] = useState({
    from: null,
    to: null,
    range: null,
  });

  const handleDateChange = (start, end, rangeKey) => {
    setCalendarValue(start && end ? [dayjs(start), dayjs(end)] : null);
    setDateFilter({ from: start, to: end, range: rangeKey ?? null });
  };

  const isInRange = (date) => {
    if (!dateFilter.from || !dateFilter.to) return true;

    const targetDate = dayjs(date);
    const startDate = dayjs(dateFilter.from).startOf("day");
    const endDate = dayjs(dateFilter.to).endOf("day");

    return targetDate.isBetween(startDate, endDate, null, "[]");
  };

  let balanceDataArr = [];
  if (balanceEquity && Array.isArray(balanceEquity)) {
    balanceDataArr = balanceEquity;
  } else if (
    accountMetrics?.account_metrics?.balance_chart &&
    Array.isArray(accountMetrics?.account_metrics?.balance_chart)
  ) {
    balanceDataArr = accountMetrics?.account_metrics?.balance_chart;
  } else {
    // Convert example data to array of objects
    balanceDataArr = balanceEquity?.date?.map((date, i) => ({
      time: date,
      balance: balanceEquity?.balance[i],
      equity: balanceEquity?.equity[i],
    }));
  }

  let profitDataArr = [];
  if (
    accountMetrics?.account_metrics?.profit_chart &&
    Array.isArray(accountMetrics?.account_metrics?.profit_chart?.date)
  ) {
    profitDataArr = accountMetrics?.account_metrics?.profit_chart?.date?.map(
      (date, i) => ({
        time: date,
        profit: accountMetrics?.account_metrics?.profit_chart?.profit[i],
      })
    );
  } else {
    profitDataArr = ProfitChart?.date?.map((date, i) => ({
      time: date,
      profit: ProfitChart?.profit[i],
    }));
  }

  balanceDataArr = balanceDataArr?.filter((d) => isInRange(d.time));
  profitDataArr = profitDataArr?.filter((d) => isInRange(d.time));

  const [selectedSegment, setSelectedSegment] = useState(() => {
    return localStorage.getItem("tradingObjectiveSegment") || "Balance";
  });

  const [activeSeries, setActiveSeries] = useState({
    Balance: true,
    Equity: true,
  });

  // Data processing for balance/equity
  const balanceData = balanceDataArr?.map((item) => item.balance);
  const equityData = balanceDataArr?.map((item) => item.equity);
  const timeLabels = balanceDataArr?.map((item) =>
    new Date(item.time).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
    })
  );

  // Data processing for profit
  const profitChartData = profitDataArr?.map((item) => item.profit);
  const profitTimeLabels = profitDataArr?.map((item) =>
    new Date(item.time).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
    })
  );

  // Balance series for area chart
  const balanceSeries = [
    { name: "Balance", data: balanceData },
    // { name: "Equity", data: equityData },
  ];
  const filteredBalanceSeries = balanceSeries?.filter(
    (s) => activeSeries[s.name]
  );

  // Profit series for bar chart
  const profitSeries = [{ name: "Profit", data: profitChartData }];

  // Y-axis range calculation for balance
  const allValues =
    balanceData &&
    equityData &&
    [...balanceData, ...equityData]?.filter((val) => typeof val === "number");
  const buffer = 5000;
  const dynamicMin =
    allValues?.length > 0
      ? Math.floor((Math.min(...allValues) - buffer) / 1000) * 1000
      : 0;
  const dynamicMax =
    allValues?.length > 0
      ? Math.ceil((Math.max(...allValues) + buffer) / 1000) * 1000
      : 10000;

  // Y-axis range for profit
  const profitMin = profitChartData && Math.min(0, ...profitChartData);
  const profitMax =
    (profitChartData && Math.max(0, ...profitChartData) + 1000) || 10000;

  // Toggle series for Balance chart
  const toggleSeries = (seriesName) => {
    setActiveSeries((prev) => {
      const newState = {
        ...prev,
        [seriesName]: !prev[seriesName],
      };
      // Ensure at least one series is active
      if (!newState.Balance && !newState.Equity) {
        return { Balance: true, Equity: true };
      }
      return newState;
    });
  };

  // Balance chart options (area)
  const balanceOptions = {
    chart: {
      type: "area",
      background: "transparent",
      toolbar: { show: false },
      animations: { enabled: false },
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
      categories: timeLabels,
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
      min: dynamicMin,
      max: dynamicMax,
      tickAmount: 7,
      labels: {
        formatter: (val) => `${FormatUSD(val)}`,
        style: {
          colors: isDark ? "#ccc" : "#000",
          fontSize: "12px",
        },
      },
    },
    tooltip: {
      x: { show: true },
    },
    legend: { show: false },
    grid: {
      borderColor: isDark ? "#17150f" : "#a8a8a8",
    },
  };

  const profitOptions = {
    chart: {
      type: "bar",
      background: "transparent",
      toolbar: { show: false },
      animations: { enabled: false },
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
      categories: profitTimeLabels,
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
      min: profitMin,
      max: profitMax,
      tickAmount: 7,
      labels: {
        // formatter: (val) => `${(val / 1000).toFixed(2)}K`,
        formatter: (val) => `${FormatUSD(val)}`,
        style: {
          colors: isDark ? "#ccc" : "#000",
          fontSize: "12px",
        },
      },
    },
    tooltip: {
      y: {
        formatter: (val) => {
          const absVal = FormatUSD(Math.abs(val));
          return val < 0 ? `-${absVal}` : absVal;
        },
        title: { formatter: () => "Profit:" },
      },
    },
    fill: { type: "solid" },
    colors: ["#9A721A"],
    grid: {
      borderColor: isDark ? "#17150f" : "#a8a8a8",
    },
    legend: { show: false },
  };

  const seriesColorMap = {
    Balance: "#6F6BF0", // blue
    Equity: "#E26D5A", // red
  };

  const activeSeriesNames = filteredBalanceSeries.map((s) => s.name);
  const activeColors = activeSeriesNames.map((name) => seriesColorMap[name]);

  const updatedBalanceOptions = {
    ...balanceOptions,
    colors: activeColors,
  };

  return (
    <div className="trading-objective-chart">
      <div className="heading">
        <p className="head-line">Trading Objective</p>
        {/* <RangeSelectorCalendar onDateChange={() => ""} /> */}
        <RangeSelectorCalendar
          onDateChange={handleDateChange}
          value={calendarValue}
          activeKey={dateFilter.range}
        />
      </div>
      <div className="legend-and-segmented">
        <SegmentedControl
          options={["Balance", "Profit"]}
          value={selectedSegment}
          onChange={(val) => {
            setSelectedSegment(val);
            localStorage.setItem("tradingObjectiveSegment", val);
          }}
          // innerWidth="1000px"
          breakpoint={200}
          newClassName="round"
          className="lsb-segmented"
        />
        {selectedSegment === "Balance" && (
          <div className="custom-legend">
            <div
              className={`legend-item ${
                activeSeries.Balance ? "" : "inactive"
              }`}
              onClick={() => toggleSeries("Balance")}
            >
              <span className="legend-color balance"></span>
              <span className="legend-label">Balance</span>
            </div>
            {/* <div className="line"></div> */}
            {/* <div
              className={`legend-item ${activeSeries.Equity ? "" : "inactive"}`}
              onClick={() => toggleSeries("Equity")}
            >
              <span className="legend-color equity"></span>
              <span className="legend-label">Equity</span>
            </div> */}
          </div>
        )}
      </div>
      <ReactApexChart
        key={`${selectedSegment}-${activeSeriesNames.join("-")}`}
        options={
          selectedSegment === "Balance" ? updatedBalanceOptions : profitOptions
        }
        series={
          selectedSegment === "Balance" ? filteredBalanceSeries : profitSeries
        }
        type={selectedSegment === "Balance" ? "area" : "bar"}
        height={260}
      />
    </div>
  );
};

export default TradingObjectiveChart;

// options={selectedSegment === "Balance" ? balanceOptions : profitOptions}
// series={
//   selectedSegment === "Balance" ? filteredBalanceSeries : profitSeries
// }
// type={selectedSegment === "Balance" ? "area" : "bar"}
// height={260}

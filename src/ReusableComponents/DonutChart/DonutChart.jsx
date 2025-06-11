import React, { useEffect, useRef } from "react";
import * as echarts from "echarts";
import "./DonutChart.scss";

const DonutChart = () => {
  const chartRef = useRef(null);

  const data = [
    { value: 20, name: "ES (s&p 500)" },
    { value: 15, name: "NQ (nasdaq)" },
    { value: 30, name: "GC (gold)" },
    { value: 10, name: "CL (oil)" },
    { value: 20, name: "6E (eurusd)" },
    { value: 15, name: "SL (Silver)" },
  ];

  const colors = [
    "#DBAE29",
    "#CB2F2E",
    "#2976DB",
    "#914BB3",
    "#613BEB",
    "#39912F",
  ];

  useEffect(() => {
    const chartInstance = echarts.init(chartRef.current);

    const option = {
      tooltip: {
        show: false,
        trigger: "item",
        formatter: "{b}: {c} ({d}%)",
      },
      color: colors,
      series: [
        {
          name: "Market",
          type: "pie",
          radius: ["60%", "90%"],
          avoidLabelOverlap: false,
          label: {
            show: false,
            position: "center",
          },
          emphasis: {
            label: {
              show: true,
              fontSize: 20,
              fontWeight: "bold",
              formatter: "{b}\n{d}%",
            },
          },
          labelLine: {
            show: false,
          },
          data: data,
        },
      ],
    };

    chartInstance.setOption(option);

    const resizeObserver = new ResizeObserver(() => {
      chartInstance.resize();
    });
    resizeObserver.observe(chartRef.current);

    return () => {
      resizeObserver.disconnect();
      chartInstance.dispose();
    };
  }, []);

  return (
    <div className="donut-chart-container">
      <p className="chart-title">Asset Allocation</p>{" "}
      {/* ✅ Add your headline here */}
      <div ref={chartRef} className="echart" />
      <div className="custom-legend">
        {data.map((item, index) => (
          <div className="legend-item" key={index}>
            <span
              className="legend-color"
              style={{ backgroundColor: colors[index] }}
            />
            <span className="legend-label">{item.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DonutChart;

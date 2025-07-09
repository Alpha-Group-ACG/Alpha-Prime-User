import React, { useEffect, useRef } from "react";
import * as echarts from "echarts";
import "./DonutChart.scss";
import { Spin } from "antd";

const DonutChart = ({ getTopInstruments, loading = false }) => {
  const chartRef = useRef(null);

  // Use getTopInstruments if provided, otherwise fallback to default data
  const data =
    typeof getTopInstruments === "function"
      ? getTopInstruments().map((item) => ({
          value: Number(Math.abs(item.value)),
          name: item.name,
        }))
      : [];
  console.log(data, "datadata");
  const colors = [
    "#DBAE29",
    "#CB2F2E",
    "#2976DB",
    "#914BB3",
    "#613BEB",
    "#39912F",
  ];

  useEffect(() => {
    if (loading) return; // Don't render chart if loading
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
    // Re-run effect if data changes
  }, [JSON.stringify(data), loading]);

  return (
    <div
      className="donut-chart-container"
      style={{ position: "relative", minHeight: 300 }}
    >
      <p className="chart-title">Asset Allocation</p>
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
          <div ref={chartRef} className="echart" />
          <div className="custom-legend">
            {data.map((item, index) => (
              <div className="legend-item" key={index}>
                <span
                  className="legend-color"
                  style={{ backgroundColor: colors[index % colors.length] }}
                />
                <span className="legend-label">{item.name}</span>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default DonutChart;

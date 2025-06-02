import React from 'react'
import "./TradesbyLots.scss"
import LineChartWithLegend from '../../../../ReusableComponents/LineChartWithLegend/LineChartWithLegend'

const TradesbyLots = () => {
    const xData = Array.from({ length: 35 }, (_, i) => `5988${i + 1}`);
    const seriesData = [
  {
    name: "Risk($) per trade",
    data: Array.from({ length: xData.length }, () =>
      Math.floor(Math.random() * 40)
    ),
  },
  {
    name: "Risk(%) per trade",
    data: Array.from({ length: xData.length }, () =>
      parseFloat((Math.random() * 5 + 1).toFixed(2))
    ),
  },
];
  return (
    <div>
      <LineChartWithLegend xCategories={xData} series={seriesData} />
    </div>
  )
}

export default TradesbyLots

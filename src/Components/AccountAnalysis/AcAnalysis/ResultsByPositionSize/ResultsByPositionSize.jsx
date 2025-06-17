import { Flex } from "antd";
import "./ResultsByPositionSize.scss";
import CandleGraph from "../../../../ReusableComponents/Graph/CandleGraph/CandleGraph";

const ResultsByPositionSize = ({ resultsPositionSize }) => {
  const chartData = {
    time: resultsPositionSize?.weekday ?? [],
    data: (resultsPositionSize?.avg_profit_loss ?? []).map((val) => ({
      amount: Number(val) || 0,
    })),
  };

  console.log(resultsPositionSize, "resultsPositionSizeresultsPositionSize");

  return (
    // <Flex className="position-size-container">
    <Flex className="candle-graph-main-container ">
      <p className="graph-container-label">Average profit/ loss</p>
      <Flex className="graph-wrapper">
        <CandleGraph
          data={chartData}
          graphType="Monthly Performance"
          dataSymbol="amount"
        />
      </Flex>
    </Flex>
    // </Flex>
  );
};

export default ResultsByPositionSize;

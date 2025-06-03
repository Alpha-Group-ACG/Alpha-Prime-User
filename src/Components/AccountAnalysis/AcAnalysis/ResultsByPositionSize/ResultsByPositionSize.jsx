import { Flex } from "antd";
import "./ResultsByPositionSize.scss";
import CandleGraph from "../../../../ReusableComponents/Graph/CandleGraph/CandleGraph";

const ResultsByPositionSize = () => {
  const dummyData = {
    time: [
      "0.01",
      "0.20",
      "0.25",
      "0.30",
      "0.50",
      "0.60",
      "0.70",
      "1.00",
      "1.25",
      "1.50",
      "3.01",
      "5.01",
    ],
    data: [
      -500, // 0.01
      -300, // 0.20
      900, // 0.25
      500, // 0.30
      800, // 0.50
      -450, // 0.60
      -350, // 0.70
      -500, // 1.00
      900, // 1.25
      500, // 1.50
      200, // 3.01
      700, // 5.01
    ],
  };

  return (
    // <Flex className="position-size-container">
    <Flex className="candle-graph-main-container ">
      <p className="graph-container-label">Average profit/ loss</p>
      <Flex className="graph-wrapper">
        <CandleGraph
          data={dummyData}
          graphType="Monthly Performance"
          dataSymbol="amount"
        />
      </Flex>
    </Flex>
    // </Flex>
  );
};

export default ResultsByPositionSize;

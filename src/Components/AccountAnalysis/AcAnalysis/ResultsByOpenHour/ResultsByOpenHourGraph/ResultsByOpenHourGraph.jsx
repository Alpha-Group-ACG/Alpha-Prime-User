import { Flex } from "antd";
import CandleGraph from "../../../../../ReusableComponents/Graph/CandleGraph/CandleGraph";
import "./ResultsByOpenHourGraph.scss";

const dummyData = {
  time: [
    "00:00-00:02",
    "00:02-00:05",
    "00:05-00:15",
    "00:15-00:30",
    "00:30-00:45",
    "00:45-01:00",
    "01:00-04:00",
    "04:00-08:00",
    "08:00-12:00",
    "12:00+",
  ],
  data: [
    -500, // 00:00-00:02
    -300, // 00:02-00:05
    1000, // 00:05-00:15
    600, // 00:15-00:30
    900, // 00:30-00:45
    -400, // 00:45-01:00
    -300, // 01:00-04:00
    -500, // 04:00-08:00
    950, // 08:00-12:00
    500, // 12:00+
  ],
};

const ResultsByOpenHourGraph = () => {
  return (
    <>
      <Flex className="candle-graph-main-container bb-generic">
        <p className="graph-container-label">Average profit/ loss</p>
        <Flex className="graph-wrapper">
          <CandleGraph
            data={dummyData}
            graphType="Monthly Performance"
            dataSymbol="amount"
          />
        </Flex>
      </Flex>
    </>
  );
};

export default ResultsByOpenHourGraph;

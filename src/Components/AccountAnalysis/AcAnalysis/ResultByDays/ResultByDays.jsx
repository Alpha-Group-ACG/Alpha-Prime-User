import { Flex } from "antd";
import "./ResultByDays.scss";
import CandleGraph from "../../../../ReusableComponents/Graph/CandleGraph/CandleGraph";
import ResultsByDaysTable from "./ResultByDaysTable/ResultByDaysTable";

const dummyData = {
  time: ["Mon", "Tue", "Wed", "Thur", "Fri"],
  data: [1500, -6200, 1800, -900, 5300],
};

const ResultsByDays = () => {
  return (
    <Flex className="resultsby-days-container">
      <p className="alpha-prime-header bb-generic">Results by Close</p>
      <Flex className="lsb-table-container">
        <Flex className="results-balance-table">
          <CandleGraph
            data={dummyData}
            graphType="Monthly Performance"
            dataSymbol="amount" // or "percentage" or any other custom string
            // title="Monthly Stats"
          />
        </Flex>
        <Flex className="results-balance-table">
          <CandleGraph
            data={dummyData}
            graphType="Monthly Performance"
            dataSymbol="amount" // or "percentage" or any other custom string
            // title="Monthly Stats"
          />
        </Flex>
      </Flex>

      <ResultsByDaysTable />
    </Flex>
  );
};

export default ResultsByDays;

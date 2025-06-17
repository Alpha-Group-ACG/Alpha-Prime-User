import { Flex } from "antd";
import "./ResultByDays.scss";
import CandleGraph from "../../../../ReusableComponents/Graph/CandleGraph/CandleGraph";
import ResultsByDaysTable from "./ResultByDaysTable/ResultByDaysTable";

const dummyData = {
  time: ["Mon", "Tue", "Wed", "Thur", "Fri"],
  data: [1500, -6200, 1800, -900, 5300],
};

const ResultsByDays = ({ data }) => {
  // Validate data and extract categories
  const categories = data && typeof data === "object" ? Object.keys(data) : [];

  // Map data for Open and Close series
  const seriesData1 =
    categories.length > 0 ? categories.map((day) => data[day]?.open || 0) : [];
  const seriesData2 =
    categories.length > 0 ? categories.map((day) => data[day]?.close || 0) : [];

  // Structure data for CandleGraphs
  const dayResultOpen = {
    data: seriesData1,
    time: categories,
  };

  const dayResultClose = {
    data: seriesData2,
    time: categories,
  };

  console.log(data, "Daatadata");

  return (
    <Flex className="resultsby-days-container">
      <p className="alpha-prime-header bb-generic">Result by Close</p>
      <Flex className="lsb-table-container">
        <Flex className="results-balance-table">
          {/* <CandleGraph
            data={dummyData}
            graphType="Monthly Performance"
            dataSymbol="amount" // or "percentage" or any other custom string
            // title="Monthly Stats"
          /> */}
          <CandleGraph
            data={dayResultOpen}
            dataSymbol="amount"
            graphType="Open"
          />
        </Flex>
        <Flex className="results-balance-table">
          {/* <CandleGraph
            data={dummyData}
            graphType="Monthly Performance"
            dataSymbol="amount"
          /> */}

          <CandleGraph
            data={dayResultClose}
            dataSymbol="amount"
            graphType="Close"
          />
        </Flex>
      </Flex>

      <ResultsByDaysTable />
    </Flex>
  );
};

export default ResultsByDays;

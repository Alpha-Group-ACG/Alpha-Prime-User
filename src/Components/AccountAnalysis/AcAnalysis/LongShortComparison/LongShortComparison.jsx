import { Flex } from "antd";
import "./LongShortComparison.scss";
import LongShortComparisonGraph from "./LongShortComparisonGraph/LongShortComparisonGraph";

const LongShortComparison = () => {
  return (
    <Flex className="longshort-comparison-container">
      <LongShortComparisonGraph />
    </Flex>
  );
};

export default LongShortComparison;

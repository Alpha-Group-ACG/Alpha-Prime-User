import { Flex } from "antd";
import "./StatisticsData.scss";
import StatusButton from "../../../../ReusableComponents/Button/StatusButton/StatusButton";

const StatisticsData = () => {
  return (
    <Flex className="statistics-data-container">
      <Flex className="statistics-info-evaluation-wrapper">
        <Flex className="statistics-info-eval">
          <h1 className="info-eval-header bb-generic">Basic Information</h1>

          <Flex className="infoeval-data-grid">
            <Flex className="data-item">
              <p className="label">Log ID</p>
              <p className="value">215896535552</p>
            </Flex>
            <Flex className="data-item">
              <p className="label">Start Date</p>
              <p className="value">31st Jan 2022</p>
            </Flex>
            <Flex className="data-item">
              <p className="label">Account Size</p>
              <p className="value">$20,352.00</p>
            </Flex>
            <Flex className="data-item">
              <p className="label">End Date</p>
              <p className="value">31st Jan 2022</p>
            </Flex>
          </Flex>
        </Flex>

        <Flex className="statistics-info-eval">
          <h1 className="info-eval-header bb-generic">Final Evaluation</h1>

          <Flex className="infoeval-data-grid">
            <Flex className="data-item">
              <Flex className="sub-data-item">
                <p className="sub-header">Max Daily Loss</p>
                <Flex className="results">
                  <p className="result-header">Result</p>
                  <p className="result-value">$1.898</p>
                </Flex>
              </Flex>
              <StatusButton text="Pass" width={51} controlHeight={26} />
            </Flex>
            <Flex className="data-item">
              <Flex className="sub-data-item">
                <p className="sub-header">Max Daily Loss</p>
                <Flex className="results">
                  <p className="result-header">Result</p>
                  <p className="result-value">$1.898</p>
                </Flex>
              </Flex>
              <StatusButton text="Pass" width={51} controlHeight={26} />
            </Flex>
            <Flex className="data-item">
              <Flex className="sub-data-item">
                <p className="sub-header">Max Daily Loss</p>
                <Flex className="results">
                  <p className="result-header">Result</p>
                  <p className="result-value">$1.898</p>
                </Flex>
              </Flex>
              <StatusButton text="Pass" width={51} controlHeight={26} />
            </Flex>
            <Flex className="data-item">
              <Flex className="sub-data-item">
                <p className="sub-header">Max Daily Loss</p>
                <Flex className="results">
                  <p className="result-header">Result</p>
                  <p className="result-value">$1.898</p>
                </Flex>
              </Flex>
              <StatusButton text="Pass" width={51} controlHeight={26} />
            </Flex>
          </Flex>
        </Flex>
      </Flex>

      <h1 className="info-eval-header bb-generic">General Statistics</h1>

      <Flex className="infoeval-data-grid2 bb-generic">
        <Flex className="data-item ">
          <span className="label">Result</span>
          <span className="value">$1,007.02</span>
        </Flex>
        <Flex className="data-item ">
          <span className="label">Win Rate</span>
          <span className="value">84.25%</span>
        </Flex>
        <Flex className="data-item ">
          <span className="label">Average Profit</span>
          <span className="value" style={{ color: "#28c76f" }}>
            $110.14
          </span>
        </Flex>
        <Flex className="data-item ">
          <span className="label">Average Loss</span>
          <span className="value" style={{ color: "#ea5455" }}>
            $63.54
          </span>
        </Flex>
      </Flex>

      <Flex className="infoeval-data-grid2 bb-generic">
        <Flex className="data-item ">
          <span className="label">Max Profit</span>
          <span className="value" style={{ color: "#28c76f" }}>
            $295.52
          </span>
        </Flex>
        <Flex className="data-item ">
          <span className="label">Max Loss</span>
          <span className="value" style={{ color: "#ea5455" }}>
            $210.01
          </span>
        </Flex>
        <Flex className="data-item ">
          <span className="label">RRR</span>
          <span className="value">1.59</span>
        </Flex>
      </Flex>
    </Flex>
  );
};

export default StatisticsData;

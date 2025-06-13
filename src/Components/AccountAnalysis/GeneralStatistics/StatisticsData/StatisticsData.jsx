import { Flex } from "antd";
import "./StatisticsData.scss";
import StatusButton from "../../../../ReusableComponents/Button/StatusButton/StatusButton";
import { useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { getAccountAnalysis } from "../../../../utils/apis/accountAnalysis";
import moment from "moment";

const StatisticsData = () => {
  const { idToken } = useSelector((state) => state.auth);
  const [accountAnalysis, setAccountAnalysis] = useState({
    results: [],
    count: 0,
  });
  const [isLoading, setIsLoading] = useState(false);

  const fetchAccountAnalysis = async () => {
    try {
      setIsLoading(true);
      const userData = await getAccountAnalysis(idToken, "292652");
      setAccountAnalysis(userData?.data?.data?.account_data_analysis);
    } catch (error) {
      console.error("Error fetching account analysis", error);
      setAccountAnalysis({ results: [], count: 0 });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAccountAnalysis();
  }, []);

  return (
    <Flex className="statistics-data-container">
      <Flex className="statistics-info-evaluation-wrapper">
        <Flex className="statistics-info-eval">
          <h1 className="info-eval-header bb-generic">Basic Information</h1>

          <Flex className="infoeval-data-grid">
            <Flex className="data-item">
              <p className="label">Log ID</p>
              <p className="value">
                {accountAnalysis?.Basic_info?.login_id || "-"}
              </p>
            </Flex>
            <Flex className="data-item">
              <p className="label">Start Date</p>
              <p className="value">
                {accountAnalysis?.Basic_info?.start_date
                  ? moment(accountAnalysis.Basic_info.start_date).format(
                      "Do MMM YYYY"
                    )
                  : "-"}
              </p>
            </Flex>
            <Flex className="data-item">
              <p className="label">Account Size</p>
              <p className="value">
                ${accountAnalysis?.Basic_info?.account_size || "-"}
              </p>
            </Flex>
            <Flex className="data-item">
              <p className="label">End Date</p>
              <p className="value">
                {accountAnalysis?.Basic_info?.end_date
                  ? moment(accountAnalysis.Basic_info.end_date).format(
                      "Do MMM YYYY"
                    )
                  : "-"}
              </p>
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
                  <p className="result-value">N/A</p>
                </Flex>
              </Flex>
              <StatusButton text="Pass" width={51} controlHeight={26} />
            </Flex>
            <Flex className="data-item">
              <Flex className="sub-data-item">
                <p className="sub-header">Minimum 10 Trading Days</p>
                <Flex className="results">
                  <p className="result-header">Result</p>
                  <p className="result-value">N/A</p>
                </Flex>
              </Flex>
              <StatusButton text="Pass" width={51} controlHeight={26} />
            </Flex>
            <Flex className="data-item">
              <Flex className="sub-data-item">
                <p className="sub-header">Max Loss</p>
                <Flex className="results">
                  <p className="result-header">Result</p>
                  <p className="result-value">N/A</p>
                </Flex>
              </Flex>
              <StatusButton text="Pass" width={51} controlHeight={26} />
            </Flex>
            <Flex className="data-item">
              <Flex className="sub-data-item">
                <p className="sub-header">Profit Target</p>
                <Flex className="results">
                  <p className="result-header">Result</p>
                  <p className="result-value">N/A</p>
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
          <span className="value">
            ${accountAnalysis?.General_statistics?.result || "-"}
          </span>
        </Flex>
        <Flex className="data-item ">
          <span className="label">Win Rate</span>
          <span className="value">
            {" "}
            {accountAnalysis?.General_statistics?.win_rate || "-"}%
          </span>
        </Flex>
        <Flex className="data-item ">
          <span className="label">Average Profit</span>
          <span className="value" style={{ color: "#28c76f" }}>
            ${accountAnalysis?.General_statistics?.Average_profit || "-"}
          </span>
        </Flex>
        <Flex className="data-item ">
          <span className="label">Average Loss</span>
          <span className="value" style={{ color: "#ea5455" }}>
            ${accountAnalysis?.General_statistics?.Average_loss || "-"}
          </span>
        </Flex>
      </Flex>

      <Flex className="infoeval-data-grid2 bb-generic">
        <Flex className="data-item ">
          <span className="label">Max Profit</span>
          <span className="value" style={{ color: "#28c76f" }}>
            ${accountAnalysis?.General_statistics?.max_profit || "-"}
          </span>
        </Flex>
        <Flex className="data-item ">
          <span className="label">Max Loss</span>
          <span className="value" style={{ color: "#ea5455" }}>
            ${accountAnalysis?.General_statistics?.max_loss || "-"}
          </span>
        </Flex>
        <Flex className="data-item ">
          <span className="label">RRR</span>
          <span className="value">
            {accountAnalysis?.General_statistics?.RRR || "-"}
          </span>
        </Flex>
      </Flex>
    </Flex>
  );
};

export default StatisticsData;

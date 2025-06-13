import { Flex } from "antd";
import CustomTable from "../../../../ReusableComponents/CustomTable/CustomTable";
import { getAccountAnalysis } from "../../../../utils/apis/accountAnalysis";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import CandleGraph from "../../../../ReusableComponents/Graph/CandleGraph/CandleGraph";

const ResultsByOpenHour = () => {
  const { idToken } = useSelector((state) => state.auth);
  const [tradeDuration, setTradeDuration] = useState({
    data: [],
    chart: {
      duration: [],
      average_profit_loss: [],
    },
  });
  const [isLoading, setIsLoading] = useState(false);

  const fetchAccountAnalysis = async () => {
    try {
      setIsLoading(true);
      const userData = await getAccountAnalysis(idToken, "292652");

      setTradeDuration(
        userData?.data?.data?.account_data_analysis?.result_by_trade_duration
      );
      console.log("Account analysis data:", userData);
    } catch (error) {
      console.error("Error fetching Open Hour:", error);
      setTradeDuration({ results: [], count: 0 });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAccountAnalysis();
  }, []);

  const chartData = {
    time: tradeDuration.chart?.duration ?? [],
    data: tradeDuration.chart?.average_profit_loss ?? [],
  };

  const columns = [
    {
      title: "Duration",
      dataIndex: "duration",
      key: "duration",
      width: 160,
    },
    {
      title: "No. Of Trades",
      dataIndex: "no_of_trade",
      key: "no_of_trade",
      width: 160,
    },
    {
      title: "Result",
      dataIndex: "results",
      key: "results",
      width: 160,
      render: (value) => {
        const formatted = `$${Math.abs(value).toFixed(2)}`;
        return (
          <span style={{ color: value >= 0 ? "#39912F" : "#CB2F2E" }}>
            {value >= 0 ? `+${formatted}` : `-${formatted}`}
          </span>
        );
      },
    },
  ];

  return (
    <Flex className="open-hour-container">
      <Flex className="candle-graph-main-container bb-generic">
        <p className="graph-container-label">Average profit/ loss</p>
        <Flex className="graph-wrapper">
          <CandleGraph
            data={chartData}
            graphType="Monthly Performance"
            dataSymbol="amount"
          />
        </Flex>
      </Flex>
      <Flex className="open-hour-table">
        <p className="open-hour-header bb-generic">Result by Days</p>
        <CustomTable
          columns={columns}
          data={tradeDuration?.data || []}
          totalItems={tradeDuration?.data?.length || 0}
          pageSize={10}
          setPageSize={() => {}}
          CurrentPageNo={1}
          rowId="key"
          triggerChange={() => {}}
        />
      </Flex>
    </Flex>
  );
};

export default ResultsByOpenHour;

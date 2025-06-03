import { Flex } from "antd";
import "./ResultsByOpenHour.scss";
import CustomTable from "../../../../ReusableComponents/CustomTable/CustomTable";
import ResultsByOpenHourGraph from "./ResultsByOpenHourGraph/ResultsByOpenHourGraph";

const ResultsByOpenHour = () => {
  const data = Array.from({ length: 100 }, (_, i) => {
    // Generate a numeric result (positive or negative)
    const getRandomResult = () => {
      const val = (Math.random() * 1000).toFixed(2);
      return Math.random() > 0.5 ? parseFloat(val) : -parseFloat(val);
    };

    // Generate a random duration time range like "02:00–04:00"
    const getRandomTime = () => {
      const startHour = Math.floor(Math.random() * 24);
      const endHour = Math.min(
        startHour + Math.floor(Math.random() * 3) + 1, // random range of 1–3 hours
        24
      );
      const pad = (n) => n.toString().padStart(2, "0");
      return `${pad(startHour)}:00–${pad(endHour)}:00`;
    };

    // Generate a random number of trades (1–10)
    const getRandomTrades = () => {
      return Math.floor(Math.random() * 10) + 1;
    };

    return {
      key: i + 1,
      duration: getRandomTime(),
      noOfTrades: getRandomTrades(),
      result: getRandomResult(), // numeric value
    };
  });

  const columns = [
    {
      title: "Day",
      dataIndex: "duration",
      key: "duration",
      width: 160,
    },
    {
      title: "No. Of Trades",
      dataIndex: "noOfTrades",
      key: "noOfTrades",
      width: 160,
    },
    {
      title: "Result",
      dataIndex: "result",
      key: "result",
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
      <ResultsByOpenHourGraph />
      <Flex className="open-hour-table">
        <p className="open-hour-header bb-generic">Results by Open Hour</p>
        <CustomTable
          columns={columns}
          data={data}
          totalItems={data.length}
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

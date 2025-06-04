import { Flex } from "antd";
import "./ResultByDaysTable.scss";
import CustomTable from "../../../../../ReusableComponents/CustomTable/CustomTable";

const data = Array.from({ length: 100 }, (_, i) => {
  // Random dollar amount
  const getRandomAmount = () =>
    (Math.random() > 0.5 ? 1 : -1) * (Math.random() * 500 + 100);

  return {
    key: i + 1,
    close: getRandomAmount(),
    trades: String(Math.floor(Math.random() * 9 + 1)).padStart(2, "0"),
    open: 306.25, // static value as in the image
  };
});

const columns = [
  {
    title: "Close",
    dataIndex: "close",
    key: "close",
    width: 160,
    render: (value) => {
      const formatted = `$${Math.abs(value).toFixed(2)}`;
      return <span>{value >= 0 ? `+${formatted}` : `-${formatted}`}</span>;
    },
  },
  {
    title: "No. of Trades",
    dataIndex: "trades",
    key: "trades",
    width: 160,
  },
  {
    title: "Open",
    dataIndex: "open",
    key: "open",
    width: 160,
    render: (value) => <span>${parseFloat(value).toFixed(2)}</span>,
  },
];

const ResultsByDaysTable = () => {
  return (
    <Flex className="resultby-days-table_wrapper">
      <p className="alpha-prime-header bb-generic">Results by Open Hour</p>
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
  );
};

export default ResultsByDaysTable;

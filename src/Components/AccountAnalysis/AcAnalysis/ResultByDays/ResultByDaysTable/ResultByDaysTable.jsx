import { Flex } from "antd";
import "./ResultByDaysTable.scss";
import CustomTable from "../../../../../ReusableComponents/CustomTable/CustomTable";

const ResultsByDaysTable = ({ data }) => {
  console.log(data, "resultbydaysresultbydays");

  const tableData = Object.entries(data || {}).map(([day, values], index) => ({
    key: index,
    day,
    open: values.open,
    close: values.close,
    trades: values.trades ?? "-", // fallback if trades is missing
  }));

  const columns = [
    // {
    //   title: "Day",
    //   dataIndex: "day",
    //   key: "day",
    //   width: 120,
    // },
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
      dataIndex: "no_of_trades",
      key: "no_of_trades",
      width: 160,
      render: (value) => {
        return <span>{value || "N/A"}</span>;
      },
    },
    {
      title: "Open",
      dataIndex: "open",
      key: "open",
      width: 160,
      render: (value) =>
        value !== undefined ? (
          <span>${parseFloat(value).toFixed(2)}</span>
        ) : (
          "-"
        ),
    },
  ];

  return (
    <Flex className="resultby-days-table_wrapper">
      <p className="alpha-prime-header bb-generic">Result by Days</p>
      <CustomTable
        columns={columns}
        data={tableData}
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

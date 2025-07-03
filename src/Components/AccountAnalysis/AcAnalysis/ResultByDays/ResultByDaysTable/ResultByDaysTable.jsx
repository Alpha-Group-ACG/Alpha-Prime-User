import { Flex } from "antd";
import "./ResultByDaysTable.scss";
import CustomTable from "../../../../../ReusableComponents/CustomTable/CustomTable";
import { FormatUSD } from "../../../../../utils/helpers/string";

const ResultsByDaysTable = ({ data }) => {
  const tableData = Object.entries(data || {}).map(([day, values], index) => ({
    key: index,
    day,
    open: values?.open ?? "-",
    close: values?.close ?? "-",
    no_of_trades: values?.no_of_trades ?? "-",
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
        return <span>{FormatUSD(value)}</span>;
      },
    },
    {
      title: "No. of Trades",
      dataIndex: "no_of_trades",
      key: "no_of_trades",
      width: 160,
      render: (value) => {
        return <span>{value}</span>;
      },
    },
    {
      title: "Open",
      dataIndex: "open",
      key: "open",
      width: 160,
      render: (value) => {
        return <span>{FormatUSD(value)}</span>;
      },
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

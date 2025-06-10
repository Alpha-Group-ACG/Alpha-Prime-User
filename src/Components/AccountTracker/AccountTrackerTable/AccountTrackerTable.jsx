import { Flex } from "antd";
import CustomTable from "../../../ReusableComponents/CustomTable/CustomTable";
import { useTheme } from "../../../Context/ThemeContext";
import "./AccountTrackerTable.scss";
import StatusButton from "../../../ReusableComponents/Button/StatusButton/StatusButton";

const AccountTrackerTable = () => {
  const { darkMode } = useTheme();
  const isDark = darkMode === "dark-mode";

  const data = Array?.from({ length: 10 }, (_, i) => ({
    key: i + 1,
    id: 1000 + i,
    phase: `Phase ${i % 2 === 0 ? "1" : "2"}`,
    platform:"Alpha Ticks",
    balance:"$90,930.96",
    payoutType: ["Paypal", "Bank", "Crypto"][i % 3],
    started:`2024-06-${10 + i} 12:3${i}`,
    ending: `2024-06-${10 + i} 12:3${i}`,
    method: ["Online", "Offline"][i % 2],
    traded:"3 days",
    profit_target:"$92,534",
    max_loss:"$ 2,000",
    status: i % 2 === 0 ? "Active" : "Inactive",
  }));

  const columns = [
    {
      title: "ID",
      dataIndex: "id",
      key: "id",
      width: 197,
    },
    {
      title: "Phase",
      dataIndex: "phase",
      key: "phase",
      width: 120,
    },
    {
      title: "Platform",
      dataIndex: "platform",
      key: "platform",
      width: 115,
    },
     {
      title: "Balance",
      dataIndex: "balance",
      key: "balance",
      width: 149,
    },
    {
      title: "Started",
      dataIndex: "started",
      key: "started",
      width: 135,
      render: (requestedOn) => {
        const [date, time] = requestedOn.split(" ");
        return (
          <div>
            <p>{date}</p>
            <p>{time}</p>
          </div>
        );
      },
    },
    {
      title: "Ending",
      dataIndex: "ending",
      key: "ending",
      width: 135,
      render: (requestedOn) => {
        const [date, time] = requestedOn.split(" ");
        return (
          <div>
            <p>{date}</p>
            <p>{time}</p>
          </div>
        );
      },
    },
    {
      title: "Days traded",
      dataIndex: "traded",
      key: "traded",
      width: 120,
    },
    {
      title: "Profit target",
      dataIndex: "profit_target",
      key: "profit_target",
      width: 130,
    },
    {
      title: "Max Loss",
      dataIndex: "max_loss",
      key: "max_loss",
      width: 130,
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      width: 117,
      render: (status) => <StatusButton text={status} controlHeight={27} />,
    },
  ];

  return (
    <Flex className="accountTracker-table-container">
      <CustomTable
        columns={columns}
        data={data}
        totalItems={data.length}
        serverSide={false}
        pageSize={10}
        CurrentPageNo={1}
        setPageSize={() => {}}
        triggerChange={() => {}}
        rowId="key"
        showTotalRow={false}
      />
    </Flex>
  );
};

export default AccountTrackerTable;

import { Flex } from "antd";
import CustomTable from "../../../ReusableComponents/CustomTable/CustomTable";
import { useTheme } from "../../../Context/ThemeContext";
import "./AccountTrackerTable.scss";
import StatusButton from "../../../ReusableComponents/Button/StatusButton/StatusButton";
import { useState } from "react";
import moment from "moment";

const AccountTrackerTable = ({ accountList = [] }) => {
  const { darkMode } = useTheme();
  const isDark = darkMode === "dark-mode";
  const [params, setParams] = useState({
    page: 1,
    page_size: 10,
    search: "",
  });

  const data = Array?.from({ length: 10 }, (_, i) => ({
    key: i + 1,
    id: 1000 + i,
    phase: `Phase ${i % 2 === 0 ? "1" : "2"}`,
    platform: "Alpha Ticks",
    balance: "$90,930.96",
    payoutType: ["Paypal", "Bank", "Crypto"][i % 3],
    started: `2024-06-${10 + i} 12:3${i}`,
    ending: `2024-06-${10 + i} 12:3${i}`,
    method: ["Online", "Offline"][i % 2],
    traded: "3 days",
    profit_target: "$92,534",
    max_loss: "$ 2,000",
    status: i % 2 === 0 ? "Active" : "Inactive",
  }));

  // const columns = [
  //   {
  //     title: "ID",
  //     dataIndex: "login_id",
  //     key: "login_id",
  //     width: 197,
  //   },
  //   {
  //     title: "Phase",
  //     dataIndex: "phase",
  //     key: "phase",
  //     width: 120,
  //   },
  //   {
  //     title: "Platform",
  //     dataIndex: "trading_platform",
  //     key: "trading_platform",
  //     width: 115,
  //   },
  //   {
  //     title: "Balance",
  //     dataIndex: "challenge_details",
  //     key: "challenge_details",
  //     width: 149,
  //     render: (challenge_details) => {
  //       const balance = challenge_details?.starting_balance ?? 0;
  //       return `$${balance.toLocaleString()}`;
  //     },
  //   },
  //   {
  //     title: "Started",
  //     dataIndex: "created_at",
  //     key: "created_at",
  //     width: 135,
  //     render: (created_at) => {
  //       if (!created_at) {
  //         return <p>-</p>;
  //       }

  //       const momentDate = moment(created_at).local(); // Converts UTC to local time
  //       return (
  //         <div>
  //           <p>{momentDate.format("DD MMM YYYY")}</p>
  //           <p>{momentDate.format("HH:mm")}</p>
  //         </div>
  //       );
  //     },
  //   },
  //   {
  //     title: "Ending",
  //     dataIndex: "expiry_date",
  //     key: "expiry_date",
  //     width: 135,
  //     render: (expiry_date) => {
  //       if (!expiry_date) {
  //         return <p>-</p>;
  //       }

  //       const momentDate = moment(expiry_date).local(); // Converts UTC to local time
  //       return (
  //         <div>
  //           <p>{momentDate.format("DD MMM YYYY")}</p>
  //           <p>{momentDate.format("HH:mm")}</p>
  //         </div>
  //       );
  //     },
  //   },
  //   {
  //     title: "Days traded",
  //     dataIndex: "traded",
  //     key: "traded",
  //     width: 120,
  //   },
  //   {
  //     title: "Profit target",
  //     dataIndex: "profit_target",
  //     key: "profit_target",
  //     width: 130,
  //   },
  //   {
  //     title: "Max Loss",
  //     dataIndex: "max_loss",
  //     key: "max_loss",
  //     width: 130,
  //   },
  //   {
  //     title: "Status",
  //     dataIndex: "status",
  //     key: "status",
  //     width: 117,
  //     render: (status) => <StatusButton text={status} controlHeight={27} />,
  //   },
  // ];
  const columns = [
    {
      title: "ID",
      dataIndex: "login_id",
      key: "login_id",
      width: 125,
      render: (id) => <p>{id ?? "-"}</p>,
    },
    {
      title: "Phase",
      dataIndex: "phase",
      key: "phase",
      width: 120,
      render: (phase) => <p>{phase ?? "-"}</p>,
    },
    {
      title: "Platform",
      dataIndex: "trading_platform",
      key: "trading_platform",
      width: 140,
      render: (platform) => <p>{platform ?? "-"}</p>,
    },
    {
      title: "Balance",
      key: "balance",
      width: 130,
      render: (_, record) =>
        record.challenge_details?.starting_balance != null ? (
          <p>${record.challenge_details.starting_balance}</p>
        ) : (
          <p>-</p>
        ),
    },
    {
      title: "Started",
      dataIndex: "created_at",
      key: "created_at",
      width: 140,
      render: (created_at) => {
        if (!created_at) return <p>-</p>;
        const momentDate = moment(created_at).local();
        return (
          <div>
            <p>{momentDate.format("DD MMM YYYY")}</p>
            <p>{momentDate.format("HH:mm")}</p>
          </div>
        );
      },
    },
    {
      title: "Ending",
      dataIndex: "expiry_date",
      key: "expiry_date",
      width: 140,
      render: (expiry_date) => {
        if (!expiry_date) return <p>-</p>;
        const momentDate = moment(expiry_date).local();
        return (
          <div>
            <p>{momentDate.format("DD MMM YYYY")}</p>
            <p>{momentDate.format("HH:mm")}</p>
          </div>
        );
      },
    },
    {
      title: "Days Traded",
      dataIndex: "days_traded",
      key: "days_traded",
      width: 120,
      render: (days_traded) => <p>{days_traded ?? "-"}</p>,
    },
    {
      title: "Profit Target",
      dataIndex: "profit_target",
      key: "profit_target",
      width: 130,
      render: (profit_target) => {
        return <p>{profit_target || "N/A"}</p>;
      },
    },
    {
      title: "Max Loss",
      key: "max_loss",
      width: 130,
      render: (_, record) =>
        record.challenge_details?.max_loss != null ? (
          <p>{record.challenge_details.max_loss}%</p>
        ) : (
          <p>-</p>
        ),
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      width: 117,
      render: (status) =>
        status ? <StatusButton text={status} controlHeight={27} /> : <p>-</p>,
    },
  ];

  return (
    <Flex className="accountTracker-table-container">
      <CustomTable
        columns={columns}
        data={accountList?.results}
        totalItems={accountList?.count}
        serverSide={true}
        pageSize={params.page_size}
        CurrentPageNo={params.page}
        setPageSize={(size) => setParams({ ...params, page_size: size })}
        triggerChange={(page) => setParams({ ...params, page })}
        rowId="key"
        showTotalRow={false}
      />
    </Flex>
  );
};

export default AccountTrackerTable;

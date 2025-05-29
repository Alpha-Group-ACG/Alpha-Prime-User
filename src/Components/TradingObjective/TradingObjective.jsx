import React from "react";
import "../AccountMetrics/AccountMetrics.scss";
import CustomTable from "../../ReusableComponents/CustomTable/CustomTable";
import { Flex } from "antd";
import NormalButton from "../../ReusableComponents/Button/NormalButton/NormalButton";
import { ShareAltOutlined } from "@ant-design/icons";
import CurveGraphExample from "../../ReusableComponents/Graph/CurveGraph/CurveGraphExample";
import CandleGraph from "../../ReusableComponents/Graph/CandleGraph/CandleGraph";
import { Link } from "react-router-dom";
import CustomBreadcrumb from "../../ReusableComponents/CustomBreadcrumb/CustomBreadcrumb";
import WhiteBorderButton from "../../ReusableComponents/Button/WhiteBorderButton/WhiteBorderButton";

const TradingObjective = () => {
  const data = Array.from({ length: 50 }, (_, i) => ({
    key: i + 1,
    account_size: "100K",
    start_balance: "$100000",
    total_passed: "1121",
    pass_rate: "78%",
    total_failed: "312",
    failed_rate: "56%",
    ratio: "6.25%",
    total: "$224525",
    account_action: "1423",
  }));

  const columns = [
    {
      title: "Account Size",
      dataIndex: "account_size",
      key: "account_size",
      width: 224.666,
    },
    {
      title: "Total Payouts Approved",
      dataIndex: "start_balance",
      key: "start_balance",
      width: 224.666,
    },
    {
      title: "Payout Request",
      dataIndex: "total_passed",
      key: "total_passed",
      width: 224.666,
    },
    {
      title: "New customers",
      dataIndex: "pass_rate",
      key: "pass_rate",
      width: 224.666,
    },
    {
      title: "Total Breached",
      dataIndex: "total_failed",
      key: "total_failed",
      width: 224.666,
    },
    {
      title: "Total Passed",
      dataIndex: "failed_rate",
      key: "failed_rate",
      width: 224.666,
    },
  ];

  const items = [
    {
      title: <Link to="/advance-stats">Daily Stats</Link>,
    },
    {
      title: <span className="code-page">Export History</span>,
    },
  ];

  const dummyData = {
    time: ["Mon", "Tue", "Wed", "Thur", "Fri"],
    data: [1500, -6200, 1800, -900, 5300],
  };

  return (
    <Flex className="account-metrics">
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

      <NormalButton text="Share" prefixIcon={<ShareAltOutlined />} width={140}>
        View Logs
      </NormalButton>

      <WhiteBorderButton
        text="Share"
        prefixIcon={<ShareAltOutlined />}
        width={140}
        height={30}
      >
        View Logs
      </WhiteBorderButton>

      <CandleGraph
        data={dummyData}
        graphType="Monthly Performance"
        dataSymbol="amount" // or "percentage" or any other custom string
        // title="Monthly Stats"
      />

      <NormalButton text="Share" enableLoader={true} />

      <CurveGraphExample />

      <CustomBreadcrumb items={items} />
    </Flex>
  );
};

export default TradingObjective;

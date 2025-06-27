import { Flex, Spin } from "antd";
import CustomTable from "../../../ReusableComponents/CustomTable/CustomTable";
import { useTheme } from "../../../Context/ThemeContext";
import "./AccountTrackerTable.scss";
import StatusButton from "../../../ReusableComponents/Button/StatusButton/StatusButton";
import { useState } from "react";
import moment from "moment";
import { FormatUSD } from "../../../utils/helpers/string";

const AccountTrackerTable = ({
  accountList = {},
  params,
  setParams,
  isLoading,
}) => {
  const columns = [
    {
      title: "Account Name",
      dataIndex: "account_name",
      key: "account_name",
      width: 140,
      render: (account_name) => <p>{account_name ?? "-"}</p>,
    },
    {
      title: "Phase",
      dataIndex: "phase",
      key: "phase",
      width: 120,
      render: (phase) => <p>{phase ?? "-"}</p>,
    },
    {
      title: "Balance",
      dataIndex: "balance",
      key: "balance",
      width: 130,
      render: (balance) =>
        balance != null ? <p>{FormatUSD(balance)}</p> : <p>-</p>,
    },
    {
      title: "Created At",
      dataIndex: "created_at",
      key: "created_at",
      width: 160,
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
      title: "Expiry Date",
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
      title: "Trading Days",
      dataIndex: "trading_days",
      key: "trading_days",
      width: 120,
      render: (trading_days) => <p>{trading_days ?? "-"}</p>,
    },
    {
      title: "Profit Target",
      dataIndex: "profit_target",
      key: "profit_target",
      width: 130,
      render: (profit_target) => <p>{FormatUSD(profit_target) || "N/A"}</p>,
    },
    {
      title: "Maximum Loss",
      dataIndex: "maximum_loss",
      key: "maximum_loss",
      width: 130,
      render: (maximum_loss) => <p>{FormatUSD(maximum_loss) || "-"}</p>,
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      width: 117,
      render: (status) =>
        status ? <StatusButton text={status} controlHeight={27} /> : <p>-</p>,
    },
    {
      title: "User",
      dataIndex: "user",
      key: "user",
      width: 180,
      render: (user) => <p>{user ?? "-"}</p>,
    },
  ];

  return (
    <Spin spinning={isLoading}>
      <CustomTable
        columns={columns}
        data={accountList?.results}
        totalItems={accountList?.count}
        serverSide={true}
        pageSize={params.page_size}
        CurrentPageNo={params.page}
        setPageSize={(size) => setParams({ ...params, page_size: size })}
        triggerChange={(page) => setParams({ ...params, page })}
        rowId="account_name"
        showTotalRow={false}
      />
    </Spin>
  );
};

export default AccountTrackerTable;

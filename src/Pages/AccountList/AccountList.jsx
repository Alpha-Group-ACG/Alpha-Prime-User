import React, { useEffect, useState } from "react";
import { cleanObject, FormatUSD } from "../../utils/helpers/string";
import { getAccountList } from "../../utils/apis/accountList";
import { useDispatch, useSelector } from "react-redux";
import { Flex, Spin, Tag } from "antd";
import CustomTable from "../../ReusableComponents/CustomTable/CustomTable";
import moment from "moment/moment";
import { useNavigate } from "react-router-dom";
import { setActiveMeticsId } from "../../utils/redux/reducers/accountMetricsSlice";

const AccountList = () => {
  const [accountList, setAccountList] = useState({ results: [], count: 0 });
  const [isLoading, setIsLoading] = useState(false);
  const { idToken } = useSelector((state) => state.auth);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [params, setParams] = useState({
    page: 1,
    page_size: 10,
    sort_by: null,
    sort_order: null,
  });

  const columns = [
    {
      title: "Account Name",
      dataIndex: "account_name",
      key: "account_name",
      // sorter: true,
    },
    {
      title: "Login ID",
      dataIndex: "login_id",
      key: "login_id",
      render: (login_id) => `${login_id || "N/A"}`,
    },
    {
      title: "Phase",
      dataIndex: "phase",
      key: "phase",
      render: (phase) => (
        <Tag color={phase === "funded" ? "green" : "blue"}>{phase}</Tag>
      ),
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status) => (
        <Tag color={status === "In Progress" ? "blue" : "red"}>{status}</Tag>
      ),
    },
    {
      title: "Balance",
      dataIndex: ["account_balance_equity", "balance"],
      key: "balance",
      render: (balance) => `${FormatUSD(balance) ?? 0}`,
    },
    {
      title: "Equity",
      dataIndex: ["account_balance_equity", "equity"],
      key: "equity",
      render: (equity) => `${FormatUSD(equity) ?? 0}`,
    },
    {
      title: "Profit Split",
      dataIndex: "profit_split",
      key: "profit_split",
      render: (split) => `${split}%`,
    },
    {
      title: "Created At",
      dataIndex: "created_at",
      key: "created_at",
      render: (date) => moment(date).format("DD/MMM/YYYY"),
    },
    {
      title: "Metrics",
      dataIndex: "id",
      key: "id",
      render: (id, row) => (
        <p
          // row.login_id
          onClick={() => {
            dispatch(setActiveMeticsId(row.login_id));
            navigate("/account-metrics");
          }}
        >
          Check Metrics
        </p>
      ),
    },
  ];

  const fetchAccountList = async () => {
    try {
      setIsLoading(true);
      const newParams = cleanObject(params);
      const userData = await getAccountList(idToken, newParams);
      setAccountList(userData?.data ?? { results: [], count: 0 });
    } catch (error) {
      console.error("Error fetching account metrics", error);
      setAccountList({ results: [], count: 0 });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSortChange = (field, order) => {
    setParams((prev) => ({
      ...prev,
      sort_by: field,
      sort_order: order,
      page: 1, // Reset to first page on sort
    }));
  };

  useEffect(() => {
    fetchAccountList();
  }, [params]);

  return (
    <Spin spinning={isLoading}>
      <Flex className="journaling-table">
        <CustomTable
          columns={columns}
          data={accountList.results || []}
          totalItems={accountList.count || 0}
          serverSide={true}
          pageSize={params.page_size}
          CurrentPageNo={params.page}
          setPageSize={(size) =>
            setParams((prev) => ({ ...prev, page_size: size, page: 1 }))
          }
          triggerChange={(page, pageSize) =>
            setParams((prev) => ({ ...prev, page, page_size: pageSize }))
          }
          rowId="id"
          showTotalRow={false}
          loading={isLoading}
          onSortChange={handleSortChange}
        />
      </Flex>
    </Spin>
  );
};

export default AccountList;

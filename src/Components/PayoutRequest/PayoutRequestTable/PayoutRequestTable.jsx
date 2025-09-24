import { Flex, Spin } from "antd";
import CustomTable from "../../../ReusableComponents/CustomTable/CustomTable";
import { useTheme } from "../../../Context/ThemeContext";
import "./PayoutRequestTable.scss";
import { ReactComponent as LightDownload } from "../../../Assets/Icons/LightModeDownload.svg";
import { ReactComponent as DarkDownload } from "../../../Assets/Icons/DarkModeDownload.svg";
import StatusButton from "../../../ReusableComponents/Button/StatusButton/StatusButton";
import { useEffect, useState, useCallback } from "react";
import { useSelector } from "react-redux";
import { getPayoutList } from "../../../utils/apis/payout";

const PayoutRequestTable = ({ isLoading, setIsLoading, payoutType }) => {
  const { darkMode } = useTheme();
  const isDark = darkMode === "dark-mode";

  const { idToken } = useSelector((state) => state.auth);
  const [payoutList, setPayoutList] = useState({ results: [], count: 0 });
  // const [isLoading, setIsLoading] = useState(false);
  const [params, setParams] = useState({
    is_active: null,
    page: 1,
    page_size: 10,
    code: "",
    category: null,
    payout_type: payoutType,
  });

  const fetchPayoutList = useCallback(async () => {
    try {
      setIsLoading(true);
      const userData = await getPayoutList(idToken, {
        is_active: params.is_active,
        page: params.page,
        page_size: params.page_size,
        code: params.code || undefined,
        category: params.category || undefined,
        payout_type: params.payout_type || undefined,
      });
      setPayoutList(userData?.data?.data || { results: [], count: 0 });
    } catch (error) {
      console.error("Error fetching Payout list:", error);
      setPayoutList({ results: [], count: 0 });
    } finally {
      setIsLoading(false);
    }
  }, [idToken, params, setIsLoading]);

  useEffect(() => {
    if (idToken) {
      fetchPayoutList();
    }
  }, [idToken, params, fetchPayoutList]);

  useEffect(() => {
    setParams((prev) => ({
      ...prev,
      payout_type: payoutType ?? null,
      page: 1,
    }));
  }, [payoutType]);

  const formatStatus = (str) => {
    if (!str) return "N/A";
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
  };

  const columns = [
    // {
    //   title: "ID",
    //   dataIndex: "id",
    //   key: "id",
    //   width: 200,
    //   render: (id) => id ?? "N/A",
    // },
    {
      title: "ID",
      dataIndex: "login_id",
      key: "login_id",
      width: 120,
      render: (login_id) => login_id ?? "N/A",
    },
    {
      title: "Payout Type",
      dataIndex: "payout_type",
      key: "payout_type",
      width: 150,
      render: (text) => text || "N/A",
    },

    {
      title: "Requested On",
      dataIndex: "created_at",
      key: "created_at",
      width: 160,
      render: (created_at) => {
        if (!created_at) return <div>N/A</div>;
        const dateObj = new Date(created_at);
        const date = dateObj.toLocaleDateString();
        const time = dateObj.toLocaleTimeString();
        return (
          <div>
            <p>{date}</p>
            <p>{time}</p>
          </div>
        );
      },
    },
    {
      title: "Method",
      dataIndex: "method",
      key: "method",
      width: 130,
      render: (text) => text || "N/A",
    },
    {
      title: "Profit Split (%)",
      dataIndex: "profit_split",
      key: "profit_split",
      width: 160,
      render: (val) => (val != null ? `${val}%` : "N/A"),
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      width: 130,
      render: (status) => (
        <StatusButton text={formatStatus(status)} controlHeight={27} />
      ),
    },
    {
      title: "Amount",
      dataIndex: "amount",
      key: "amount",
      width: 130,
      render: (val) => (val != null ? `$${val.toFixed(2)}` : "N/A"),
    },
    {
      title: "Certificate",
      key: "invoice",
      dataIndex: "invoice",
      width: 130,
      render: (val) => {
        return (
          <Flex justify="center" style={{ cursor: "pointer" }}>
            {val ? <>{isDark ? <DarkDownload /> : <LightDownload />}</> : "N/A"}
          </Flex>
        );
      },
    },
  ];

  return (
    <Spin spinning={isLoading}>
      <Flex className="payoutrequest-table-container">
        <CustomTable
          columns={columns}
          data={payoutList?.results || []}
          serverSide={true}
          pageSize={params.page_size}
          totalItems={payoutList?.count || 0}
          CurrentPageNo={params.page}
          setPageSize={(val) =>
            setParams((prev) => ({ ...prev, page_size: val, page: 1 }))
          }
          triggerChange={(page) => setParams((prev) => ({ ...prev, page }))}
          rowId="id"
          showTotalRow={false}
        />
      </Flex>
    </Spin>
  );
};

export default PayoutRequestTable;

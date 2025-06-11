import { Button, Flex, Spin, Tag } from "antd";
import { DownloadOutlined } from "@ant-design/icons";
import CustomTable from "../../../ReusableComponents/CustomTable/CustomTable";
import { useTheme } from "../../../Context/ThemeContext";
import "./PayoutRequestTable.scss";
import { ReactComponent as LightDownload } from "../../../Assets/Icons/LightModeDownload.svg";
import { ReactComponent as DarkDownload } from "../../../Assets/Icons/DarkModeDownload.svg";
import StatusButton from "../../../ReusableComponents/Button/StatusButton/StatusButton";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { getPayoutList } from "../../../utils/apis/payout";

const PayoutRequestTable = () => {
  const { darkMode } = useTheme();
  const isDark = darkMode === "dark-mode";

  const statuses = ["In progress", "Approved", "Rejected"];
  const payoutTypes = ["Paypal", "Bank", "Coinbase"];
  const methods = ["Online"];

  const { idToken } = useSelector((state) => state.auth);
  const [payoutList, setPayoutList] = useState({ results: [], count: 0 });
  const [isLoading, setIsLoading] = useState(false);
  const [params, setParams] = useState({
    is_active: null,
    page: 1,
    page_size: 10,
    code: "",
    category: null,
  });

  const fetchPayoutList = async () => {
    try {
      setIsLoading(true);
      const userData = await getPayoutList(idToken, {
        is_active: params.is_active,
        page: params.page,
        page_size: params.page_size,
        code: params.code || undefined,
        category: params.category || undefined,
      });
      setPayoutList(userData?.data?.data || { results: [], count: 0 });
      console.log(userData?.data?.data, "fetching list jjjjpah");
    } catch (error) {
      console.error("Error fetching Payout list:", error);
      setPayoutList({ results: [], count: 0 });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (idToken) {
      fetchPayoutList();
    }
  }, [idToken, params]);

  // const data = Array.from({ length: 50 }, (_, i) => {
  //   const status = statuses[i % statuses.length];
  //   const payoutType = payoutTypes[i % payoutTypes.length];
  //   const method = methods[0];
  //   const id = 215846545 + i;
  //   const requestedOn = "02/07/2024 04:07:43";
  //   const amount = "$1,826.00";

  //   return {
  //     key: i,
  //     id,
  //     payoutType,
  //     requestedOn,
  //     method,
  //     status,
  //     amount,
  //   };
  // });

  const statusColors = {
    "In progress": "#f4b740",
    Approved: "#2eb67d",
    Rejected: "#e01e5a",
  };

  const columns = [
    {
      title: "ID",
      dataIndex: "id",
      key: "id",
      width: 200,
    },
    {
      title: "Login ID",
      dataIndex: "login_id",
      key: "login_id",
      width: 120,
    },
    {
      title: "Payout Type",
      dataIndex: "payout_type",
      key: "payout_type",
      width: 150,
      render: (text) => <div>{text || "-"}</div>,
    },
    {
      title: "Method",
      dataIndex: "method",
      key: "method",
      width: 130,
      render: (text) => <div>{text || "-"}</div>,
    },
    {
      title: "Requested On",
      dataIndex: "created_at",
      key: "created_at",
      width: 160,
      render: (created_at) => {
        if (!created_at) return <div>-</div>;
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
      title: "Profit Split (%)",
      dataIndex: "profit_split",
      key: "profit_split",
      width: 160,
      render: (val) => <div>{val ? `${val}%` : "-"}</div>,
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      width: 130,
      render: (status) => (
        <StatusButton text={status?.toUpperCase()} controlHeight={27} />
      ),
    },
    {
      title: "Amount",
      dataIndex: "amount",
      key: "amount",
      width: 110,
      render: (val) => `$${val?.toFixed(2)}`,
    },
    {
      title: "Certificate",
      key: "certificate",
      width: 100,
      render: () => (
        <Flex justify="center">
          {isDark ? <DarkDownload /> : <LightDownload />}
        </Flex>
      ),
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
          className="payoutrequest-table-container"
        />
      </Flex>
    </Spin>
  );
};

export default PayoutRequestTable;

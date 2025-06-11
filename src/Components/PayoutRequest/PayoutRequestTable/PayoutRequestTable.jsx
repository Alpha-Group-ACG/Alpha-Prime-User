import { Button, Flex, Tag } from "antd";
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
  const [isLoading, setIsLoading] = useState(false);
  const [payoutList, setPayoutList] = useState([]);

  const fetchPayoutList = async () => {
    try {
      setIsLoading(true);
      const userData = await getPayoutList(idToken);
      setPayoutList(userData);
      console.log(userData, "acountmetrics metrics");
    } catch (error) {
      console.error("Error fetching account metrics", error);
      setPayoutList([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPayoutList();
  }, []);

  const data = Array.from({ length: 50 }, (_, i) => {
    const status = statuses[i % statuses.length];
    const payoutType = payoutTypes[i % payoutTypes.length];
    const method = methods[0];
    const id = 215846545 + i;
    const requestedOn = "02/07/2024 04:07:43";
    const amount = "$1,826.00";

    return {
      key: i,
      id,
      payoutType,
      requestedOn,
      method,
      status,
      amount,
    };
  });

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
      width: 120,
    },
    {
      title: "Payout Type",
      dataIndex: "payoutType",
      key: "payoutType",
      width: 130,
    },
    {
      title: "Requested On",
      dataIndex: "requestedOn",
      key: "requestedOn",
      width: 140,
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
      title: "Method",
      dataIndex: "method",
      key: "method",
      width: 110,
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      width: 130,
      render: (status) => <StatusButton text={status} controlHeight={27} />,
    },
    {
      title: "Amount",
      dataIndex: "amount",
      key: "amount",
      width: 110,
    },
    {
      title: "Certificate",
      key: "certificate",
      width: 100,
      render: () => (
        <Flex>{isDark ? <DarkDownload /> : <LightDownload />}</Flex>
      ),
    },
  ];

  return (
    <Flex className="payoutrequest-table-container">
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

export default PayoutRequestTable;

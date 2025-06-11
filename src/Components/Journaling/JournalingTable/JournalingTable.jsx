import BorderButton from "../../../ReusableComponents/Button/BorderButton/BorderButton";
import WhiteBorderButton from "../../../ReusableComponents/Button/WhiteBorderButton/WhiteBorderButton";
import CustomTable from "../../../ReusableComponents/CustomTable/CustomTable";
import "./JournalingTable.scss";
import { Flex } from "antd";
import { useTheme } from "../../../Context/ThemeContext";
import { ReactComponent as AddIcon } from "../../../Assets/Icons/AddIcon.svg";
import { ReactComponent as WhiteIcon } from "../../../Assets/Icons/whiteAddIcon.svg";
import FilterButton from "../JournalingFilterButton/JournalingFilterButton";
import JournalingFilterButton from "../JournalingFilterButton/JournalingFilterButton";
import MiniGraph from "../../../ReusableComponents/Graph/MiniGraph/MiniGraph";
import { useEffect, useState } from "react";
import { ReactComponent as DownIcon } from "../../../Assets/Icons/DownArrow.svg";
import AddTradeModal from "../../../ReusableComponents/TradingObjectiveChart/Modal/AddTradeModal/AddTradeModal";
import { getTradeJournal } from "../../../utils/apis/tradeJournal";
import { cleanObject } from "../../../utils/helpers/string";
import { useSelector } from "react-redux";

const JournalingTable = () => {
  const actions = ["Buy", "Sell"];
  const symbols = ["EUR/USD", "USD/JPY", "GBP/USD"];
  const sampleData = [80, 60, 40, 50, 55, 30];
  const [modalOpen, setModalOpen] = useState(false);
  const [modalKey, setModalKey] = useState(0);
  const { darkMode } = useTheme();
  const isDark = darkMode === "dark-mode";
  const { idToken } = useSelector((state) => state.auth);
  const [isLoading, setIsLoading] = useState(false);
  const [tradeJournal, setTradeJournal] = useState([]);
  const [params, setParams] = useState({
    page: 1,
    page_size: 10,
    search: "",
  });

  const fetchTradeJournal = async () => {
    try {
      setIsLoading(true);
      const newParams = cleanObject(params);
      const userData = await getTradeJournal(idToken, newParams, "292652");
      setTradeJournal(userData);
      console.log(userData, "acountmetrics metrics");
    } catch (error) {
      console.error("Error fetching account metrics", error);
      setTradeJournal({ results: [], count: 0 });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchTradeJournal();
  }, [params]);

  const data = Array.from({ length: 50 }, (_, i) => {
    const action = actions[Math.floor(Math.random() * actions.length)];
    const symbol = symbols[Math.floor(Math.random() * symbols.length)];
    const openTime = "02/07/2024 04:07:43";
    const closeTime = "02/07/2024 04:07:43";
    const lots = "0.16";
    const sl = "1.24";
    const tp = "1.18";
    const openPrice = "1.862.08";
    const closePrice = `${Math.floor(Math.random() * 10)}/${Math.floor(
      Math.random() * 10
    )}/${Math.floor(Math.random() * 30)}`;
    const pips = "-3.651";
    const profit = "-3.651";
    const duration = `${Math.floor(Math.random() * 3) + 1}D`;
    const gain = "-0.10%";

    return {
      key: i + 1,
      id: 67592488 + i,
      openTime,
      closeTime,
      symbol,
      action,
      lots,
      sl,
      tp,
      openPrice,
      closePrice,
      pips,
      profit,
      duration,
      gain,
    };
  });

  const columns = [
    {
      title: "Id",
      dataIndex: "id",
      key: "id",
      width: 125,
      render: (id, row) => {
        return (
          <Flex className="id-trade-history" vertical>
            <p
            //   style={{ textDecoration: "underline", cursor: "pointer" }}
            //   onClick={() => {
            //     setSelectedTradeData(null); // Reset first to allow re-click
            //     setTimeout(() => {
            //       setSelectedTradeData(row);
            //       setGraphModalOpen(true);
            //     }, 0);
            //   }}
            >
              {id}
            </p>
          </Flex>
        );
      },
    },
    {
      title: "Open Time",
      dataIndex: "openTime",
      key: "openTime",
      width: 110,
      render: (openTime) => {
        const [open, time] = openTime.split(" ");
        return (
          <div>
            <p>{open}</p>
            <p>{time}</p>
          </div>
        );
      },
    },
    {
      title: "Close Time",
      dataIndex: "closeTime",
      key: "closeTime",
      width: 110,
      render: (closeTime) => {
        const [close, time] = closeTime.split(" ");
        return (
          <div>
            <p>{close}</p>
            <p>{time}</p>
          </div>
        );
      },
    },
    {
      title: (
        <div className="icon">
          Symbol <DownIcon />
        </div>
      ),
      dataIndex: "symbol",
      key: "symbol",
      width: 110,
    },
    {
      title: (
        <div className="icon">
          Action <DownIcon />
        </div>
      ),
      dataIndex: "action",
      key: "action",
      width: 110,
      render: (action) => (
        <span style={{ color: action === "Buy" ? "#39912F" : "#CB2F2E" }}>
          {action}
        </span>
      ),
    },
    {
      title: (
        <div className="icon">
          Lots <DownIcon />
        </div>
      ),
      dataIndex: "lots",
      key: "lots",
      width: 110,
    },
    { title: "SL(pips)", dataIndex: "sl", key: "sl", width: 120 },
    { title: "TP(pips)", dataIndex: "tp", key: "tp", width: 120 },
    {
      title: "Open Price",
      dataIndex: "openPrice",
      key: "openPrice",
      width: 130,
    },
    {
      title: "Close Price",
      dataIndex: "closePrice",
      key: "closePrice",
      width: 130,
    },
    {
      title: "Pips",
      dataIndex: "pips",
      key: "pips",
      width: 110,
      render: (pips) => (
        <span style={{ color: parseFloat(pips) < 0 ? "#CB2F2E" : "#39912F" }}>
          {pips}
        </span>
      ),
    },
    {
      title: "Profit",
      dataIndex: "profit",
      key: "profit",
      width: 110,
      render: (profit) => (
        <span style={{ color: parseFloat(profit) < 0 ? "#CB2F2E" : "#39912F" }}>
          {profit}
        </span>
      ),
    },
    {
      title: "Duration",
      dataIndex: "duration",
      key: "duration",
      width: 120,
    },
    {
      title: "Gain",
      dataIndex: "gain",
      key: "gain",
      width: 110,
      render: (gain) => (
        <span style={{ color: parseFloat(gain) < 0 ? "#CB2F2E" : "#39912F" }}>
          {gain}
        </span>
      ),
    },
    {
      title: "Graph",
      dataIndex: "graph",
      key: "graph",
      width: 110,
      render: () => <MiniGraph data={sampleData} />,
    },
  ];

  const myExpandedRowRender = () => (
    <Flex className="main-expandDropdown">
      <Flex className="row1-table-description">
        <Flex className="row1-all-items">
          <h3>Is this a counter trend trade?</h3>
          <p>No</p>
        </Flex>
        <Flex className="row1-all-items">
          <h3>Trigger</h3>
          <p>-</p>
        </Flex>
        <Flex className="row1-all-items">
          <h3>Supporting Evidence</h3>
          <p>-</p>
        </Flex>
        <Flex className="row1-all-items">
          <h3>Opposing Evidence</h3>
          <p>-</p>
        </Flex>
        <Flex className="row1-all-items">
          <h3>Heads up</h3>
          <p>-</p>
        </Flex>
      </Flex>
      <Flex className="row2-main-container">
        <Flex className="row2-table-description">
          <Flex className="row2-header">
            <h3>EntryPlans</h3>
          </Flex>

          <Flex className="row2-table-content">
            <Flex className="row2-all-items">
              <h3>Entry Oder Price</h3>
              <p>No</p>
            </Flex>
            <Flex className="row2-all-items">
              <h3>Max stop price</h3>
              <p>-</p>
            </Flex>
            <Flex className="row2-all-items">
              <h3>Size</h3>
              <p>-</p>
            </Flex>
            <Flex className="row2-all-items">
              <h3>Max $ Loss</h3>
              <p>-</p>
            </Flex>
          </Flex>
        </Flex>

        <Flex className="row2-table-description">
          <Flex className="row2-header">
            <h3>Exit Plans</h3>
          </Flex>

          <Flex className="row2-table-content">
            <Flex className="row2-all-items">
              <h3>Technical Stop</h3>
              <p>No</p>
            </Flex>
            <Flex className="row2-all-items">
              <h3>Exit target/Trigger</h3>
              <p>-</p>
            </Flex>
            <Flex className="row2-all-items">
              <h3>Time Stop</h3>
              <p>-</p>
            </Flex>
            <Flex className="row2-all-items">
              <h3>Est. Risk/Reward</h3>
              <p>-</p>
            </Flex>
          </Flex>
        </Flex>
      </Flex>

      <Flex className="row3-table-description">
        <h3>Notes/Insights/Results</h3>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt.
        </p>
      </Flex>
    </Flex>
  );

  return (
    <Flex className="journaling-table-container">
      <Flex className="journaling-header-container">
        <p className="header-txt">Trading Activity</p>
        <Flex className="header-btn">
          <BorderButton
            text="Add Trade"
            controlHeight={44}
            leftIcon={isDark ? <WhiteIcon /> : <AddIcon />}
            onClick={() => {
              setModalKey((prev) => prev + 1); // This will force the modal to remount
              setModalOpen(true); // This will open the modal
            }}
          />

          <JournalingFilterButton />
        </Flex>
      </Flex>

      <CustomTable
        columns={columns}
        expandedRowRender={myExpandedRowRender}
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

      <AddTradeModal
        // key={modalKey}
        open={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </Flex>
  );
};

export default JournalingTable;

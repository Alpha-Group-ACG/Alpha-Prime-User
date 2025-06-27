import { Flex, Spin } from "antd";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { ReactComponent as AddIcon } from "../../../Assets/Icons/AddIcon.svg";
import { ReactComponent as WhiteIcon } from "../../../Assets/Icons/whiteAddIcon.svg";
import { useTheme } from "../../../Context/ThemeContext";
import BorderButton from "../../../ReusableComponents/Button/BorderButton/BorderButton";
import CustomTable from "../../../ReusableComponents/CustomTable/CustomTable";
import MiniGraph from "../../../ReusableComponents/Graph/MiniGraph/MiniGraph";
import AddTradeModal from "../../../ReusableComponents/TradingObjectiveChart/Modal/AddTradeModal/AddTradeModal";
import { getTradeJournal } from "../../../utils/apis/tradeJournal";
import { cleanObject } from "../../../utils/helpers/string";
import JournalingFilterButton from "../JournalingFilterButton/JournalingFilterButton";
import "./JournalingTable.scss";
import FilterButton from "../../../ReusableComponents/Button/FilterButton/FilterButton";

const JournalingTable = () => {
  const sampleData = [80, 60, 40, 50, 55, 30];
  const [modalOpen, setModalOpen] = useState(false);
  const [modalKey, setModalKey] = useState(0);
  const { darkMode } = useTheme();
  const isDark = darkMode === "dark-mode";
  const { idToken } = useSelector((state) => state.auth);
  const [isLoading, setIsLoading] = useState(false);
  const [tradeJournal, setTradeJournal] = useState([]);

  const [selectedFilters, setSelectedFilters] = useState([null]);

  useEffect(() => {
    if (tradeJournal) {
      console.log("Trade Journal Data:", tradeJournal);
    }
  }, [tradeJournal]);

  const fetchTradeJournal = async () => {
    try {
      setIsLoading(true);
      const userData = await getTradeJournal(idToken);
      setTradeJournal(userData?.data?.data);
    } catch (error) {
      console.error("Error fetching account metrics", error);
      setTradeJournal([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchTradeJournal();
  }, [idToken]);

  const columns = [
    {
      title: "ID",
      dataIndex: "id",
      key: "id",
      width: 100,
      render: (id) => <p>{id ?? "N/A"}</p>,
    },
    {
      title: "Date",
      dataIndex: "date",
      key: "date",
      width: 160,
      render: (dateStr) => {
        if (!dateStr) return "N/A";
        const date = new Date(dateStr);
        const formattedDate = date.toLocaleDateString();
        const formattedTime = date.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        });
        return (
          <div>
            <p>{formattedDate}</p>
            <p>{formattedTime}</p>
          </div>
        );
      },
    },
    {
      title: "Symbol",
      dataIndex: "symbol",
      key: "symbol",
      width: 120,
      render: (symbol) => symbol ?? "N/A",
    },
    {
      title: "Action",
      dataIndex: "trade_type",
      key: "trade_type",
      width: 110,
      render: (type) => (
        <span style={{ color: type === "Buy" ? "#39912F" : "#CB2F2E" }}>
          {type ?? "N/A"}
        </span>
      ),
    },
    {
      title: "Entry",
      dataIndex: "entry",
      key: "entry",
      width: 100,
      render: (entry) => entry ?? "N/A",
    },
    {
      title: "Order Price",
      dataIndex: "order_price",
      key: "order_price",
      width: 140,
      render: (price) => price ?? "N/A",
    },
    {
      title: "Max Stop Price",
      dataIndex: "max_stop_price",
      key: "max_stop_price",
      width: 160,
      render: (price) => price ?? "N/A",
    },
    {
      title: "Size",
      dataIndex: "size",
      key: "size",
      width: 100,
      render: (size) => size ?? "N/A",
    },
    {
      title: "Max $ Loss",
      dataIndex: "max_loss",
      key: "max_loss",
      width: 140,
      render: (loss) => loss ?? "N/A",
    },
    {
      title: "Technical Stop",
      dataIndex: "technical_stop",
      key: "technical_stop",
      width: 160,
      render: (stop) => stop ?? "N/A",
    },
    {
      title: "Exit Target",
      dataIndex: "exit_target",
      key: "exit_target",
      width: 130,
      render: (target) => target ?? "N/A",
    },
    {
      title: "Time Stop",
      dataIndex: "time_stop",
      key: "time_stop",
      width: 130,
      render: (time) => time ?? "N/A",
    },
    {
      title: "Risk/Reward",
      dataIndex: "risk_or_reward",
      key: "risk_or_reward",
      width: 140,
      render: (rr) => rr ?? "N/A",
    },
    {
      title: "Profit",
      dataIndex: "profit",
      key: "profit",
      width: 100,
      render: (profit) => (
        <span style={{ color: parseFloat(profit) < 0 ? "#CB2F2E" : "#39912F" }}>
          {profit ?? "N/A"}
        </span>
      ),
    },
    // {
    //   title: "Graph",
    //   key: "graph",
    //   width: 110,
    //   render: () => <MiniGraph data={sampleData} />,
    // },
  ];

  const myExpandedRowRender = (record) => (
    <Flex className="main-expandDropdown">
      <Flex className="row1-table-description">
        <Flex className="row1-all-items">
          <h3>Is this a counter trend trade?</h3>
          <p>
            {record.counter_trend !== undefined
              ? record.counter_trend
                ? "Yes"
                : "No"
              : "N/A"}
          </p>
        </Flex>
        <Flex className="row1-all-items">
          <h3>Trigger</h3>
          <p>{record.trigger ?? "N/A"}</p>
        </Flex>
        <Flex className="row1-all-items">
          <h3>Supporting Evidence</h3>
          <p>{record.supporting_evidence ?? "N/A"}</p>
        </Flex>
        <Flex className="row1-all-items">
          <h3>Opposing Evidence</h3>
          <p>{record.opposing_evidence ?? "N/A"}</p>
        </Flex>
        <Flex className="row1-all-items">
          <h3>Heads Up</h3>
          <p>{record.heads_up ?? "N/A"}</p>
        </Flex>
        <Flex className="row1-all-items">
          <h3>Alerts Placed</h3>
          <p>
            {record.alerts_placed !== undefined
              ? record.alerts_placed
                ? "Yes"
                : "No"
              : "N/A"}
          </p>
        </Flex>
        <Flex className="row1-all-items">
          <h3>System Rules</h3>
          <p>{record.system_rules ?? "N/A"}</p>
        </Flex>
        <Flex className="row1-all-items">
          <h3>Result in Fear</h3>
          <p>{record.result_in_fear ?? "N/A"}</p>
        </Flex>
        <Flex className="row1-all-items">
          <h3>Greed or Pride</h3>
          <p>{record.greed_or_pride ?? "N/A"}</p>
        </Flex>
        <Flex className="row1-all-items">
          <h3>User</h3>
          <p>{record.user ?? "N/A"}</p>
        </Flex>
      </Flex>
      <Flex className="row2-main-container">
        <Flex className="row2-table-description">
          <Flex className="row2-header">
            <h3>Entry Plans</h3>
          </Flex>
          <Flex className="row2-table-content">
            <Flex className="row2-all-items">
              <h3>Entry Order Price</h3>
              <p>{record.order_price ?? "N/A"}</p>
            </Flex>
            <Flex className="row2-all-items">
              <h3>Max Stop Price</h3>
              <p>{record.max_stop_price ?? "N/A"}</p>
            </Flex>
            <Flex className="row2-all-items">
              <h3>Size</h3>
              <p>{record.size ?? "N/A"}</p>
            </Flex>
            <Flex className="row2-all-items">
              <h3>Max $ Loss</h3>
              <p>{record.max_loss ?? "N/A"}</p>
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
              <p>{record.technical_stop ?? "N/A"}</p>
            </Flex>
            <Flex className="row2-all-items">
              <h3>Exit Target/Trigger</h3>
              <p>{record.exit_target ?? "N/A"}</p>
            </Flex>
            <Flex className="row2-all-items">
              <h3>Time Stop</h3>
              <p>{record.time_stop ?? "N/A"}</p>
            </Flex>
            <Flex className="row2-all-items">
              <h3>Est. Risk/Reward</h3>
              <p>{record.risk_or_reward ?? "N/A"}</p>
            </Flex>
          </Flex>
        </Flex>
      </Flex>
      <Flex className="row3-table-description">
        <h3>Notes/Insights/Results</h3>
        <p dangerouslySetInnerHTML={{ __html: record.notes ?? "N/A" }} />
      </Flex>
    </Flex>
  );
  const options = [
    { label: "All", value: null },
    { label: "Profit", value: "Profit" },
    { label: "Buy", value: "Buy" },
    { label: "Sell", value: "Sell" },
  ];

  const filteredTradeJournal = tradeJournal?.filter((trade) => {
    // If "All" is selected, show all data
    if (selectedFilters.includes(null)) return true;
    if (!selectedFilters.length) return true;
    let match = false;
    if (selectedFilters.includes("Profit") && parseFloat(trade.profit) > 0)
      match = true;
    if (selectedFilters.includes("Buy") && trade.trade_type === "Buy")
      match = true;
    if (selectedFilters.includes("Sell") && trade.trade_type === "Sell")
      match = true;

    return match;
  });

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
              setModalKey((prev) => prev + 1); // Force modal remount
              setModalOpen(true); // Open modal
            }}
            options={options}
          />
          <FilterButton
            options={options}
            selectedValues={selectedFilters}
            onChange={(val) => {
              // If 'All' is selected, reset to only [null]
              if (val.includes(null)) {
                setSelectedFilters([null]);
              } else {
                setSelectedFilters(val);
              }
            }}
            isMulti
            buttonText="Filter"
            controlHeight={40}
            showClearButton={true}
          />{" "}
        </Flex>
      </Flex>

      <Spin spinning={isLoading}>
        <Flex className="journaling-table">
          <CustomTable
            columns={columns}
            expandedRowRender={myExpandedRowRender}
            data={filteredTradeJournal || []}
            rowId="id"
            showTotalRow={false}
            loading={isLoading}
          />
        </Flex>
      </Spin>

      <AddTradeModal
        key={modalKey}
        open={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </Flex>
  );
};

export default JournalingTable;

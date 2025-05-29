import React from "react";
import "./AccountAnalysis.scss";
import CustomTabs from "../../ReusableComponents/CustomTabs/CustomTabs";
import SegmentedControl from "../../ReusableComponents/SegmentedControl/SegmentedControl"
import TradingObjectiveChart from "../../ReusableComponents/TradingObjectiveChart/TradingObjectiveChart";

const AccountAnalysis = () => {
  const tabItems = [
    { label: "All", key: "all" },
    { label: "New", key: "new" },
    { label: "Approved", key: "approved" },
    { label: "Rejected", key: "rejected" },
    { label: "Flagged", key: "flagged" },
  ];
  return (
    <div className="account-analysis">
      <CustomTabs
        items={tabItems}
        breakpoint={1050}
        //   activeKey={activeTab}
        //   onChange={(key) => setActiveTab(key)}
      />
      <SegmentedControl
            options={["Long/Short Balance", "Result by days", "Long / Short Comparison", "Trading days Analysis", "Results by Position size",]}
            defaultValue="Balance"
            innerWidth="1000px"
            // onChange={handleSegmentChange}
            borderRadiusSM={6}
            newClassName="round"
            className="lsb-segmented"
          />

          <TradingObjectiveChart/>
    </div>
  );
};

export default AccountAnalysis;

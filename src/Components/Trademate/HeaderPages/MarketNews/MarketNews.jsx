import React, { useState } from "react";
import "./MarketNews.scss";
import CustomTabs from "../../../../ReusableComponents/CustomTabs/CustomTabs";
import { Flex } from "antd";

const MarketNews = () => {
  const [selectedSegment, setSelectedSegment] = useState("News Feed");

  const tabItems = [
    { label: "News Feed ", key: "News Feed" },
    { label: "Twitter Feed", key: "Twitter Feed" },
  ];

  return (
    <Flex className="market-news">
      <Flex className="tabs">
        <CustomTabs
          items={tabItems}
          breakpoint={300}
          //   activeKey={activeTab}
          //   onChange={(key) => setActiveTab(key)}
        />
      </Flex>
      {selectedSegment === "News Feed" && (
        <iframe
          title="Forex"
          name="Forex"
          // src=""
          width={"100%"}
          height={"100%"}
        ></iframe>
      )}
      {selectedSegment === "Twitter Feed" && (
        <iframe
          title="Forex"
          name="Forex"
          // src=""
          width={"100%"}
          height={"100%"}
        ></iframe>
      )}
    </Flex>
  );
};

export default MarketNews;

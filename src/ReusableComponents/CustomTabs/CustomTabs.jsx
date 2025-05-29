import React, { useEffect, useState } from "react";
import { Tabs, ConfigProvider, Select } from "antd";
import "./CustomTabs.scss";

const CustomTabs = ({
  items = [],
  activeKey,
  onChange,
  className = "",
  breakpoint = 768, // Customize screen width threshold
  ...restProps
}) => {
  const [isMobileView, setIsMobileView] = useState(window.innerWidth < breakpoint);

  useEffect(() => {
    const handleResize = () => {
      setIsMobileView(window.innerWidth < breakpoint);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [breakpoint]);

  return (
    <ConfigProvider
      theme={{
        components: {
          Tabs: {
            itemColor: "#fff",
            itemSelectedColor: "#B38A2B",
            itemHoverColor: "#B38A2B",
            inkBarColor: "#B38A2B",
          },
        },
      }}
    >
      {isMobileView ? (
        <Select
          className={`custom-tabs-dropdown ${className}`}
          value={activeKey}
          onChange={onChange}
          options={items.map((item) => ({ label: item.label, value: item.key }))}
        />
      ) : (
        <Tabs
          activeKey={activeKey}
          onChange={onChange}
          items={items}
          className={`custom-tabs ${className}`}
          {...restProps}
        />
      )}
    </ConfigProvider>
  );
};

export default CustomTabs;


//to use

// const tabItems = [
//   { label: 'All', key: 'all' },
//   { label: 'New', key: 'new' },
//   { label: 'Approved', key: 'approved' },
//   { label: 'Rejected', key: 'rejected' },
//   { label: 'Flagged', key: 'flagged' },
// ];

// const [activeTab, setActiveTab] = useState("all");

{/* <CustomTabs
  items={tabItems}
  activeKey={activeTab}
  onChange={(key) => setActiveTab(key)}
/>; */}


import React, { useEffect, useState } from "react";
import { Tabs, ConfigProvider, Select } from "antd";
import "./CustomTabs.scss";
const CustomTabs = ({
  items = [],
  activeKey,
  onChange,
  className = "",
  breakpoint = 768,
  ...restProps
}) => {
  const [isMobileView, setIsMobileView] = useState(
    window.innerWidth < breakpoint
  );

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
          options={items.map((item) => ({
            label: item.label,
            value: item.key,
          }))}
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

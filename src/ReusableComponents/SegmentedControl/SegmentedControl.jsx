import React, { useEffect, useState } from "react";
import "./SegmentedControl.scss";
import { Card, ConfigProvider, Flex, Segmented, Select } from "antd";
import { useTheme } from "../../Context/ThemeContext";

const SegmentedControl = ({
  options = [],
  value,
  onChange = () => {},
  cardStyle = {},
  segmentedProps = {},
  borderRadiusSM = 0,
  borderRadius = 6,
  selectBorderRadius = 0,
  breakpoint = 768, // default value if none provided
  newClassName,
}) => {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= breakpoint);
  const { darkMode } = useTheme();
  const isDark = darkMode === "dark-mode";

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= breakpoint);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [breakpoint]);

  const formattedOptions =
    typeof options[0] === "string"
      ? options.map((item) => ({ label: item, value: item }))
      : options;

  return (
    <Flex className="segmented-selector">
      <ConfigProvider
        theme={{
          components: {
            Segmented: {
              trackBg: "transparent",
              itemSelectedBg: isDark ? "#B38A2B" : "#6E4E02",
              itemColor: "#fff",
              itemSelectedColor: "black",
              itemHoverBg: isDark ? "#120E04" : "#fdfbee",
              itemActiveBg: isDark ? "#120E04" : "#fdfbee",
              itemHoverColor: isDark ? "#fff" : "#000",
              borderRadius: borderRadius,
              borderRadiusSM: borderRadiusSM,
              fontSize: 14,
              fontFamily: "TT Norms Pro Regular",
            },
          },
        }}
      >
        <Flex className={`Mob-selector ${newClassName}`} style={cardStyle}>
          {isMobile ? (
            <Select
              value={value}
              onChange={onChange}
              options={formattedOptions}
              style={{
                width: "100%",
                borderRadius: selectBorderRadius,
              }}
            />
          ) : (
            <Segmented
              options={options}
              value={value}
              onChange={onChange}
              {...segmentedProps}
            />
          )}
        </Flex>
      </ConfigProvider>
    </Flex>
  );
};

export default SegmentedControl;

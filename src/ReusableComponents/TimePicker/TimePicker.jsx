import React, { useState } from "react";
import { TimePicker as AntdTimePicker, ConfigProvider, Flex } from "antd";
import dayjs from "dayjs";
import { useTheme } from "../../Context/ThemeContext";
import "./TimePicker.scss";

const TimePicker = ({
  label,
  value,
  onChange,
  onBlur,
  placeholder = "Select time",
  use12Hours = true,
  format = "hh:mm:ss A", // include seconds
  error = "",
  className = "",
  borderRadius = 6,
  style = {},
  ...restProps
}) => {
  const [hovering, setHovering] = useState(false);
  const { darkMode } = useTheme();
  const isDark = darkMode === "dark-mode";

  const commonToken = {
    borderRadius,
    paddingBlock: 10,
    paddingInline: 20,
    affixPaddingInline: 20,
    fontFamily: "TT Norms Pro Regular",
    fontSize: 14,
    fontWeightStrong: 400,
  };

  const themeOverrides = {
    token: {
      colorPrimary: "#B38A2B",
      colorPrimaryHover: "#B38A2B",
    },
    components: {
      TimePicker: {
        ...commonToken,
        colorBgContainer: isDark ? "var(--Canvas-Bg, #120E04)" : "#FDFBEE",
        colorBorder: isDark ? "#2F2820" : "#CFD0CB",
        hoverBorderColor: isDark ? "#B38A2B" : "#6e4e02",
        activeBorderColor: isDark ? "#B38A2B" : "#6e4e02",
        colorText: isDark ? "#ffffff" : "#1B1B1B",
        colorTextPlaceholder: isDark
          ? "var(--Paragraph-text-colour, #6a6761)"
          : "#1B1B1B",
      },
    },
  };

  return (
    <Flex
      className={`custom-time-picker-container ${
        isDark ? "darkMode" : "lightMode"
      } ${className}`}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      style={style}
      vertical
    >
      {label && <label className="input-label">{label}</label>}

      <ConfigProvider theme={themeOverrides}>
        <AntdTimePicker
          use12Hours={false}
          format="HH:mm:ss"
          value={value ? dayjs(value, ["HH:mm:ss"]) : null}
          onChange={(time, timeString) => onChange && onChange(timeString)}
          onBlur={onBlur}
          placeholder={placeholder}
          getPopupContainer={(trigger) => trigger.parentNode} // ✅ fix overflow clipping
          className={`custom-time-picker ${hovering ? "hovering" : ""}`}
          status={error ? "error" : undefined}
          {...restProps}
        />
      </ConfigProvider>

      {error && <div className="input-error">{error}</div>}
    </Flex>
  );
};

export default TimePicker;

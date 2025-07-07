import React, { useEffect } from "react";
import { ConfigProvider, DatePicker as AntDatePicker } from "antd";
import dayjs from "dayjs";
import "dayjs/locale/en";
import enUS from "antd/es/date-picker/locale/en_US";
import "./DatePicker.scss";
import { useTheme } from "../../Context/ThemeContext";

// Custom locale with single-letter weekdays
const customLocale = {
  ...enUS,
  lang: {
    ...enUS.lang,
    shortWeekDays: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], // Change to ["Sun", "Mon", ...] if you want full 3-letter days
  },
};

const DatePicker = (props) => {
  const { darkMode } = useTheme();
  const isDark = darkMode === "dark-mode";
  useEffect(() => {
    const color = darkMode === "dark-mode" ? "#fff" : "#1b1b1b";
    document.documentElement.style.setProperty("--picker-suffix-color", color);
  }, [darkMode]);

  return (
    <div className="custom-date-picker-wrapper">
      <ConfigProvider
        theme={{
          token: {
            colorBgBase: "#1A1A1A",
            colorText: "#FFF",
            colorPrimary: "#B38A2B",
            colorBorder: "#333",
          },
          components: {
            DatePicker: {
              colorBgContainer: "#1A1A1A",
              colorTextPlaceholder: "#777",
              colorTextDisabled: "#555",
              cellHoverBg: isDark ? "#292929" : "#cfd0cb",
              colorIcon: "#B38A2B",
              borderRadius: 6,
              controlHeight: 40,
              fontSize: 14,
            },
          },
        }}
      >
        <AntDatePicker
          showToday={false}
          locale={customLocale}
          getPopupContainer={() => document.querySelector(".ant-modal-content")}
          popupClassName="custom-dark-picker"
          style={{
            borderColor: "#333",
            color: "#FFF",
            height: 40,
            width: "100%",
            borderRadius: 6,
            paddingLeft: 12,
          }}
          {...props}
        />
      </ConfigProvider>
    </div>
  );
};

export default DatePicker;

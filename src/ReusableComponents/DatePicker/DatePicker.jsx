import React from "react";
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

const DatePicker = () => {
  const { darkMode } = useTheme();
  const isDark = darkMode === "dark-mode";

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
          defaultValue={dayjs()}
          allowClear={false}
          showToday={false}
          locale={customLocale}
          popupClassName="custom-dark-picker"
          style={{
            borderColor: "#333",
            color: "#FFF",
            height: 40,
            width: "100%",
            borderRadius: 6,
            paddingLeft: 12,
          }}
        />
      </ConfigProvider>
    </div>
  );
};

export default DatePicker;

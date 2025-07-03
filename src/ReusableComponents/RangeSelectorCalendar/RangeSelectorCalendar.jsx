import React, { useState } from "react";
import "./RangeSelectorCalendar.scss";
import { ConfigProvider, DatePicker, Flex } from "antd";
import Calender from "../../Assets/Icons/Calender.svg";
import separator from "../../Assets/Icons/Seprater.svg";
import { useTheme } from "../../Context/ThemeContext";
import dayjs from "dayjs";

const { RangePicker } = DatePicker;

const quickRanges = [
  { label: "Last 1 month", value: [dayjs().subtract(1, "month"), dayjs()] },
  { label: "Last 3 month", value: [dayjs().subtract(3, "month"), dayjs()] },
  { label: "Last 6 month", value: [dayjs().subtract(6, "month"), dayjs()] },
  { label: "Last 1 year", value: [dayjs().subtract(1, "year"), dayjs()] },
  { label: "All time", value: [null, null] },
];

const RangeSelectorCalendar = ({
  borderRadius = "",
  backgroundColor = "transparent",
  onDateChange,
}) => {
  const { darkMode } = useTheme();
  const isDark = darkMode === "dark-mode";

  const [activeButton, setActiveButton] = useState(null);
  const [selectedDates, setSelectedDates] = useState([]);

  const handleQuickSelect = (index) => {
    setActiveButton(index);
    setSelectedDates(quickRanges[index].value);
    if (onDateChange) {
      const [start, end] = quickRanges[index].value;
      onDateChange(start, end);
    }
  };

  return (
    <Flex className="rangeSelectorCalendarContainer">
      <ConfigProvider
        theme={{
          components: {
            DatePicker: {
              colorBgContainer: backgroundColor,
              colorBorder: isDark ? "#4a4a4a" : "#CFD0CB",
              activeBorderColor: "#B38A2B",
              hoverBorderColor: "#B38A2B",
              cellRangeBorderColor: isDark ? "#4a4a4a" : "#CFD0CB",
              borderRadius: borderRadius,
              colorText: isDark ? "#fff" : "#000",
              colorTextPlaceholder: isDark ? "#fff" : "#000",
            },
          },
        }}
      >
        <RangePicker
          value={selectedDates}
          onChange={(dates) => {
            setSelectedDates(dates);
            setActiveButton(null); // Remove active state if manual selection
            if (onDateChange) {
              const [start, end] = dates || [];
              onDateChange(start, end);
            }
          }}
          disabledDate={(current) => current && current > dayjs().endOf('day')}
          renderExtraFooter={() => (
            <Flex className="quick-select-buttons">
              {quickRanges.map((item, index) => (
                <button
                  key={index}
                  className={activeButton === index ? "active" : ""}
                  onClick={() => handleQuickSelect(index)}
                >
                  {item.label}
                </button>
              ))}
            </Flex>
          )}
          suffixIcon={
            <img
              src={Calender}
              alt="calendar"
              style={{ width: 24, height: 24 }}
            />
          }
          separator={
            <img
              src={separator}
              alt="separator"
              style={{ width: 50, height: 30 }}
            />
          }
          getPopupContainer={() => document.querySelector('.ant-modal-content')} //
        />
      </ConfigProvider>
    </Flex>
  );
};

export default RangeSelectorCalendar;
// const handleDateChange = (start, end) => {
//   console.log(start, end, "handleDateChange");
//   const formattedStart = start ? moment(start).format("YYYY-MM-DD") : "";
//   const formattedEnd = end ? moment(end).format("YYYY-MM-DD") : "";

//   setParams((prev) => ({
//     ...prev,
//     page: 1,
//     start_date: formattedStart,
//     end_date: formattedEnd,
//   }));
// };

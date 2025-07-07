import "./RangeSelectorCalendar.scss";
import { useState, useEffect } from "react";
import { ConfigProvider, DatePicker, Flex } from "antd";
import Calender from "../../Assets/Icons/Calender.svg";
import separator from "../../Assets/Icons/Seprater.svg";
import { useTheme } from "../../Context/ThemeContext";
import dayjs from "dayjs";

const { RangePicker } = DatePicker;

const quickRanges = [
  {
    label: "Last 1 month",
    value: [dayjs().subtract(1, "month"), dayjs()],
    key: "1M",
  },
  {
    label: "Last 3 month",
    value: [dayjs().subtract(3, "month"), dayjs()],
    key: "3M",
  },
  {
    label: "Last 6 month",
    value: [dayjs().subtract(6, "month"), dayjs()],
    key: "6M",
  },
  {
    label: "Last 1 year",
    value: [dayjs().subtract(1, "year"), dayjs()],
    key: "1Y",
  },
  {
    label: "Last 2 year",
    value: [dayjs().subtract(2, "year"), dayjs()],
    key: "2Y",
  },
  {
    label: "Last 3 year",
    value: [dayjs().subtract(3, "year"), dayjs()],
    key: "3Y",
  },
  {
    label: "Last 5 year",
    value: [dayjs().subtract(5, "year"), dayjs()],
    key: "5Y",
  },
  { label: "All time", value: [null, null], key: null },
];

const RangeSelectorCalendar = ({
  borderRadius = "",
  backgroundColor = "transparent",
  onDateChange,
  value,
  activeKey,
}) => {
  const { darkMode } = useTheme();
  const isDark = darkMode === "dark-mode";
  const [open, setOpen] = useState(false);
  const [activeButton, setActiveButton] = useState(null);
  const [selectedDates, setSelectedDates] = useState([]);

  const handleQuickSelect = (index) => {
    setActiveButton(index);
    const selected = quickRanges[index];
    const selectedValue = selected.key === null ? [] : selected.value;

    setSelectedDates(selectedValue);
    if (onDateChange) {
      const [start, end] = selected.value;
      onDateChange(start, end, selected.key);
    }

    setTimeout(() => setOpen(false), 0);
  };

  useEffect(() => {
    setSelectedDates(value || []);
  }, [value]);

  useEffect(() => {
    const idx = quickRanges.findIndex((q) => q.key === activeKey);
    setActiveButton(idx !== -1 ? idx : null);
  }, [activeKey]);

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
          open={open}
          onOpenChange={(val) => setOpen(val)}
          value={selectedDates.length ? selectedDates : null}
          onChange={(dates) => {
            const safeDates = dates || [];
            setSelectedDates(safeDates);
            setActiveButton(null);
            setOpen(false);
            if (onDateChange) {
              const [start, end] = safeDates;
              onDateChange(start, end, null);
            }
          }}
          disabledDate={(current) => current && current > dayjs().endOf("day")}
          renderExtraFooter={() => (
            <Flex className="quick-select-buttons">
              {quickRanges.map((item, index) => (
                <button
                  key={index}
                  className={activeButton === index ? "active" : ""}
                  onClick={() => {
                    handleQuickSelect(index);
                    setOpen(false);
                  }}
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
          getPopupContainer={() => document.querySelector(".ant-modal-content")}
        />
      </ConfigProvider>
    </Flex>
  );
};

export default RangeSelectorCalendar;

import { ConfigProvider, DatePicker as AntDatePicker } from "antd";
import React from "react";
import dayjs from "dayjs";
import "./DatePicker.scss";
// import { ReactComponent as Calender } from "../../assets/icons/CalenderIcon.svg";

const DatePicker = () => {
  return (
    <div className="custom-date-picker-wrapper">
      {" "}
      {/* Parent class here */}
      <ConfigProvider
        theme={{
          token: {
            colorBgBase: "#1A1A1A",
            colorText: "#FFF",
            colorPrimary: "##B38A2B",
            colorBorder: "#333",
          },
          components: {
            DatePicker: {
              colorBgContainer: "#1A1A1A",
              colorTextPlaceholder: "#777",
              colorTextDisabled: "#555",
              cellHoverBg: "#292929",
              colorIcon: "##B38A2B",
              borderRadius: 8,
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
          popupClassName="custom-dark-picker"
          //   suffixIcon={
          //     <span style={{ display: "flex", alignItems: "center", gap: 10 }}>
          //       <Calender />
          //       <span style={{ color: "#FFF" }}>Date</span>
          //     </span>
          //   }
          style={{
            backgroundColor: "#1A1A1A",
            borderColor: "#333",
            color: "#FFF",
            height: 40,
            width: "100%",
            borderRadius: 8,
            paddingLeft: 12,
          }}
        />
      </ConfigProvider>
    </div>
  );
};

export default DatePicker;

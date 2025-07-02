import React, { useState } from "react";
import { ConfigProvider, TimePicker, Flex } from "antd";
import dayjs from "dayjs";
import "./TimePickerField.scss";
import { useTheme } from "../../Context/ThemeContext";

const TimePickerField = ({
  label = "Time",
  placeholder = "Select time",
  value,
  onChange,
  onBlur,
  borderRadius = 6,
  style = {},
  pickerClassName = "",
  labelClassName = "",
  disabled,
  error = "",
  allowClear = true,
  needConfirm = true,
  format = "HH:mm:ss",
  ...restProps
}) => {
  const [hovering, setHovering] = useState(false);
  const { darkMode } = useTheme();
  const isDark = darkMode !== "light-mode";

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
      DatePicker: {
        ...commonToken,
        colorBgContainer: isDark ? "var(--Canvas-Bg, #120E04)" : "#FDFBEE",
        colorBorder: isDark ? "#2F2820" : "#CFD0CB",
        hoverBorderColor: isDark ? "#B38A2B" : "#CFD0CB",
        activeBorderColor: isDark ? "#B38A2B" : "#CFD0CB",
        colorText: isDark ? "#ffffff" : "#1B1B1B",
        colorTextPlaceholder: isDark
          ? "var(--Paragraph-text-colour, #6a6761)"
          : "#1B1B1B",
      },
    },
  };

  return (
    <Flex
      className={`inputfield-contaier timepicker-container ${
        hovering ? "hovering" : ""
      }`}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      style={style}
    >
      {label && (
        <label className={`input-label ${labelClassName}`}>{label}</label>
      )}

      <ConfigProvider theme={themeOverrides}>
        <TimePicker
          value={
            value && dayjs(value, format).isValid()
              ? dayjs(value, format)
              : null
          }
          onChange={(t, str) => onChange?.(str)}
          onBlur={onBlur}
          placeholder={placeholder}
          format={format}
          allowClear={allowClear}
          needConfirm={needConfirm}
          disabled={disabled}
          className={`input-text ${pickerClassName}`}
          status={error ? "error" : undefined}
          {...restProps}
        />
      </ConfigProvider>

      {error && <div className="input-error">{error}</div>}
    </Flex>
  );
};

export default TimePickerField;

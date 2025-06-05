import React, { useState } from "react";
import { ConfigProvider, Flex, Input } from "antd";
import { useTheme } from "../../Context/ThemeContext";
import "./TextAreaField.scss";

const { TextArea } = Input;

const TextAreaField = ({
  label = "Label",
  placeholder = "Enter text...",
  value,
  onChange,
  borderRadius = 6,
  minHeight = 68,
  style = {},
  inputClassName = "",
  labelClassName = "",
  error = "",
  ...restProps
}) => {
  const [hovering, setHovering] = useState(false);
  const { darkMode } = useTheme();
  const isDark = darkMode === "dark-mode";

  const darkInputTheme = {
    components: {
      Input: {
        colorBgContainer: "var(--Canvas-Bg, #120E04)",
        colorBorder: "#2F2820",
        hoverBorderColor: "#B38A2B",
        activeBorderColor: "#B38A2B",
        borderRadius: borderRadius,
        colorText: "#ffffff",
        colorTextPlaceholder: "var(--Paragraph-text-colour, #fff)",
        fontFamily: "TT Norms Pro Regular",
        fontSize: 14,
        fontWeightStrong: 400,
        addonBg: "var(--Canvas-Bg, #120E04)",
      },
    },
  };

  const lightInputTheme = {
    components: {
      Input: {
        colorBgContainer: "#FDFBEE",
        colorBorder: "#CFD0CB",
        hoverBorderColor: "#CFD0CB",
        activeBorderColor: "#CFD0CB",
        borderRadius: borderRadius,
        colorText: "#1B1B1B",
        colorTextPlaceholder: "#1B1B1B",
        fontFamily: "TT Norms Pro Regular",
        fontSize: 14,
        fontWeightStrong: 400,
        addonBg: "#FDFBEE",
      },
    },
  };

  return (
    <Flex
      className={`inputfield-contaier ${hovering ? "hovering" : ""}`}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      vertical
    >
      {label && (
        <label className={`input-label ${labelClassName}`}>{label}</label>
      )}
      <ConfigProvider theme={isDark ? darkInputTheme : lightInputTheme}>
        <TextArea
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          //   autoSize={{ minRows: 4 }}
          {...restProps}
          style={{
            minHeight,
            borderRadius,
            ...style,
          }}
          className={`textarea-text ${inputClassName}`}
        />
      </ConfigProvider>
      {error && <div className="input-error">{error}</div>}
    </Flex>
  );
};

export default TextAreaField;

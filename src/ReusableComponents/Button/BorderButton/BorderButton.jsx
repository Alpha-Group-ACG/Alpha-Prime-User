import React from "react";
import "./BorderButton.scss";
import { Button, ConfigProvider, Flex } from "antd";

const BorderButton = ({
  text = "View Logs",
  onClick,
  borderRadius = 6,
  controlHeight = 44,
  type = "default",
  style = {},
  leftIcon,
  RightIcon,

  ...restProps
}) => {
  return (  
    <Flex className="border-button">
      <ConfigProvider
        theme={{
          components: {
            Button: {
              defaultBg: "transparent",
              colorBgContainer: "transparent",
              defaultColor: "#fff",
              defaultHoverColor: "#fff",
              defaultGhostBorderColor: "none",
              borderRadius: borderRadius,
              fontSize: 16,
              controlHeight: controlHeight,
              fontFamily: "TT Norms Pro Regular",
              lineType: "none",
              fontWeight: 500,
              colorBorder: "var(--Brand-Gradient, #B38A2B)",
              borderStyle: "solid", // ✅ Explicit border style
              borderWidth: 1, // ✅ Border width
            },
          },
        }}
      >
        <Button
          className="button-border"
          color="primary"
          variant="outlined"
          type={type}
          onClick={onClick}
          {...restProps}
        >
          {leftIcon && (
            <span className="icon">
              {typeof leftIcon === "function" ? <leftIcon /> : leftIcon}
            </span>
          )}
          <p> {text} </p>
          {RightIcon && (
            <span className="icon">
              {typeof RightIcon === "function" ? <RightIcon /> : RightIcon}
            </span>
          )}
        </Button>
      </ConfigProvider>
    </Flex>
  );
};

export default BorderButton;

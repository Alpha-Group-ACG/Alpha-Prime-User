import React, { useState } from "react";
import { Button, ConfigProvider, Flex } from "antd";
import "./WhiteBorderButton.scss";
import Spinner from "../../Spinner/Spinner";

const WhiteBorderButton = ({
  text = "View Logs",
  children,
  className = "",
  type = "default",
  onClick,
  width = "100px",
  enableLoader = false,
  loadingIndex = 0,
  isLoading = false,
  prefixIcon = null,
  height = "37px", // ✅ Optional left icon
  ...restProps
}) => {
  const [loadings, setLoadings] = useState([]);

  const enterLoading = (index) => {
    setLoadings((prev) => {
      const newLoadings = [...prev];
      newLoadings[index] = true;
      return newLoadings;
    });

    setTimeout(() => {
      setLoadings((prev) => {
        const newLoadings = [...prev];
        newLoadings[index] = false;
        return newLoadings;
      });

      if (onClick) onClick(); // Callback after simulated loading
    }, 1000);
  };

  const handleClick = () => {
    if (enableLoader) {
      enterLoading(loadingIndex);
    } else if (onClick) {
      onClick();
    }
  };

  return (
    <Flex className={`white-border-button ${className}`}>
      <ConfigProvider
        theme={{
          components: {
            Button: {
              defaultBg: "rgba(159, 159, 159, 0.05))",
              defaultHoverBorderColor: "rgba(184, 230, 255, 0.07))",
              colorBgContainer: "rgba(159, 159, 159, 0.05))",
              colorText: "#fff",
              defaultHoverColor: "rgba(184, 230, 255, 0.07))",
              colorPrimaryActive: "rgba(184, 230, 255, 0.07))",
              defaultBorderColor: "rgba(184, 230, 255, 0.07))",
              dangerShadow: "none",
              controlHeight: height,
              colorBgContainerDisabled: "#B38A2B",
              colorTextDisabled: "#fff",
              borderColorDisabled: "#B38A2B",
            },
          },
        }}
      >
        <Button
          type={type}
          onClick={handleClick}
          loading={enableLoader ? loadings[loadingIndex] : false}
          {...restProps}
          style={{ width: width, height: height }}
          className="border-btn-container"
        >
          {isLoading ? (
            <Spinner />
          ) : (
            <span className="button-content">
              {prefixIcon && <span className="prefix-icon">{prefixIcon}</span>}
              {children || text}
            </span>
          )}
        </Button>
      </ConfigProvider>
    </Flex>
  );
};

export default WhiteBorderButton;

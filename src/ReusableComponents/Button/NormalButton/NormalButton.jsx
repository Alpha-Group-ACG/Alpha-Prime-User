import React, { useState } from "react";
import { Button, ConfigProvider, Flex } from "antd";
import "./NormalButton.scss";
import Spinner from "../../Spinner/Spinner";

const NormalButton = ({
  text = "View Logs",
  children,
  className = "",
  type = "default",
  onClick,
  width = "100px",
  enableLoader = false,
  loadingIndex = 0,
  isLoading = false,
  prefixIcon = null, // ✅ Optional left icon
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
    <Flex className={`normal-button ${className}`}>
      <ConfigProvider
        theme={{
          components: {
            Button: {
              defaultBg: "#B38A2B",
              defaultHoverBorderColor: "none",
              colorBgContainer: "#B38A2B",
              colorText: "#fff",
              defaultHoverColor: "#fff",
              colorPrimaryActive: "#fff",
              defaultBorderColor: "none",
              dangerShadow: "none",
              controlHeight: 44,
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
          style={{ width: width }}
          className="normal-btn-container"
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

export default NormalButton;

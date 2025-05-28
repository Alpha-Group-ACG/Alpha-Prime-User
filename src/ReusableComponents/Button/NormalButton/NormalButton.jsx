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
  enableLoader = false,
  loadingIndex = 0,
  isLoading = false,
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

      // Callback triggered after simulated loading
      if (onClick) onClick();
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
              colorBgContainerDisabled: "#B38A2B", // Keeps the same background when disabled
              colorTextDisabled: "#fff", // Keeps the same text color when disabled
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
        >
          {isLoading ? <Spinner /> : children || text}
        </Button>
      </ConfigProvider>
    </Flex>
  );
};

export default NormalButton;

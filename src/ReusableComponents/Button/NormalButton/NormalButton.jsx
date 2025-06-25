import React, { useState } from "react";
import { Button, ConfigProvider, Flex } from "antd";
import "./NormalButton.scss";
import Spinner from "../../Spinner/Spinner";
import { useTheme } from "../../../Context/ThemeContext";

const NormalButton = ({
  text = "View Logs",
  children,
  className = "",
  type = "default",
  onClick,
  width = "100%",
  enableLoader = false,
  loadingIndex = 0,
  isLoading = false,
  prefixIcon = null,
  suffixIcon = null, 
  controlHeight = 44,
  ...restProps
}) => {
  const [loadings, setLoadings] = useState([]);
  const { darkMode } = useTheme();
  const isDark = darkMode === "dark-mode";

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

  // 🟡 Theme definitions
  const buttonTheme = isDark
    ? {
        Button: {
          defaultBg: "#B38A2B",
          defaultHoverBorderColor: "none",
          colorBgContainer: "#B38A2B",
          colorText: "#fff",
          defaultHoverColor: "#fff",
          colorPrimaryActive: "#fff",
          defaultBorderColor: "none",
          dangerShadow: "none",
          controlHeight: controlHeight,
          colorBgContainerDisabled: "#B38A2B",
          colorTextDisabled: "#fff",
          borderColorDisabled: "#B38A2B",
        },
      }
    : {
        Button: {
          defaultBg: "#6e4e02",
          defaultHoverBorderColor: "none",
          colorText: "#fff",
          defaultHoverColor: "#fff",
          colorPrimaryActive: "#fff",
          // defaultBorderColor: "darkred",
          dangerShadow: "none",
          defaultBorderColor: "none",
          controlHeight: controlHeight,
          colorBgContainerDisabled: "#ffcccc",
          colorTextDisabled: "#fff",
          borderColorDisabled: "#ffcccc",
        },
      };

  return (
    <Flex className={`normal-button ${className}`}>
      <ConfigProvider theme={{ components: buttonTheme }}>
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
              {suffixIcon && <span className="suffix-icon">{suffixIcon}</span>}
            </span>
          )}
        </Button>
      </ConfigProvider>
    </Flex>
  );
};

export default NormalButton;

import { Flex } from "antd";
import React, { useRef } from "react";

const Screener = () => {
  const iframeRef = useRef(null);
  const widgetId = "ScreenerWidget-o51va29";
  const widgetSrc =
    "https://widget.darqube.com/screener-widget?token=67d173d1f85e9266236efcbc";
  return (
    <Flex className="screener" style={{ width: "100%" }}    >
      <iframe
        ref={iframeRef}
        id={widgetId}
        src={widgetSrc}
        style={{ border: "none", width: "100%", height: "100%" }}
        title="Screener Widget"
      />
    </Flex>
  );
};

export default Screener;

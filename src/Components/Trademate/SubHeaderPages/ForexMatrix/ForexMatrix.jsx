import { Flex } from "antd";
import React from "react";

const ForexMatrix = () => {
  return (
    <Flex className="forex-widget" style={{ width: '100%' }}>
      <iframe
        title="Forex Widget"
        name="ForexWidget"
        src="https://darqube.com/external-embedding/forex-widget?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJ3aWRnZXQiOnsiZGVmYXVsdHMiOlsiUG9wdWxhciIsIk1ham9yIiwiTWlub3IiXSwiY3VzdG9tcyI6e319LCJ3X3R5cGUiOiJGb3JleFdpZGdldCIsImZlX2NmZyI6eyJjbW9kZSI6MCwiZmNsciI6InJnYmEoMjU1LCAyNTUsIDI1NSwgMSkiLCJiZyI6InJnYmEoMjEsIDI1LCAzMCwgMSkiLCJoIjo0ODAsInciOjkwMCwiYXN6Ijp0cnVlLCJsbmciOiJlbiIsImhkaWNuIjpmYWxzZSwid3RtViI6eyJ0eXBlIjoiRGFycXViZSIsImVuYWJsZWQiOnRydWV9fSwiZXhwIjoxNjcwMTU4NDI1LCJzdWIiOiJhY2Nlc3MifQ.frrATGQRC5rKpNhypXYErvnbYJvtjdgsLoVizXPN0Wk"
        id="ForexWidget"
        width="100%"
        height="100%"
        style={{
          border: "none",
          minHeight: "80vh",
        }}
      ></iframe>
    </Flex>
  );
};

export default ForexMatrix;

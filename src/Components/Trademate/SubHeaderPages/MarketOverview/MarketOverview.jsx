import { Flex } from "antd";
import React from "react";

const MarketOverview = () => {
  return (
    <Flex className="market-overview" style={{ width: '100%' }}>
      <iframe
        title="Market Overview"
        name="MarketOverview"
        src="https://darqube.com/external-embedding/market-overview?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJ3aWRnZXQiOnsib3ZlcnZpZXdfc2VjdGlvbnMiOltdLCJpbnN0cnVtZW50cyI6eyJDUllQVE8iOltdLCJTVE9DS1MiOltdLCJGT1JFWCI6W119fSwid190eXBlIjoiTWFya2V0T3ZlcnZpZXciLCJmZV9jZmciOnsiY2hjbHIiOiJyZ2JhKDYxLCAxODcsIDE1NCwgMSkiLCJjbW9kZSI6MCwiZmNsciI6InJnYmEoMjU1LCAyNTUsIDI1NSwgMSkiLCJiZyI6InJnYmEoMjEsIDI1LCAzMCwgMSkiLCJoIjo5NDAsInciOjMzMCwiYXN6Ijp0cnVlLCJsbmciOiJlbiIsImhkaWNuIjpmYWxzZSwid3RtViI6eyJ0eXBlIjoiRGFycXViZSIsImVuYWJsZWQiOnRydWV9LCJzbWIiOnsiQlRDVVNELkFHUiI6IkJpdGNvaW4iLCJFVEhVU0QuQUdSIjoiRXRoZXJldW0iLCJYUlBVU0QuQUdSIjoiWFJQIiwiQkNIVVNELkFHUiI6IkJpdGNvaW4gQ2FzaCIsIkxUQ1VTRC5BR1IiOiJMaXRlY29pbiIsIlVTRFRVU0QuQUdSIjoiVGV0aGVyIiwiVFNMQS5VUyI6IlRlc2xhIEluYyIsIkFBUEwuVVMiOiJBcHBsZSBJbmMiLCJNRVRBLlVTIjoiTWV0YSBQbGF0Zm9ybXMgSW5jLiIsIkFNWk4uVVMiOiJBbWF6b24uY29tIEluYyIsIkdPT0dMLlVTIjoiQWxwaGFiZXQgSW5jIENsYXNzIEEiLCJNU0ZULlVTIjoiTWljcm9zb2Z0IENvcnBvcmF0aW9uIiwiRVVSVVNELkZPUkVYIjoiRXVybyAvIFVTIERvbGxhciIsIlVTREpQWS5GT1JFWCI6IlVTIERvbGxhciAvIEphcGFuZXNlIFllbiIsIkdCUFVTRC5GT1JFWCI6IlBvdW5kIFN0ZXJsaW5nIC8gVVMgRG9sbGFyIiwiQVVEVVNELkZPUkVYIjoiQXVzdHJhbGlhbiBEb2xsYXIgLyBVUyBEb2xsYXIiLCJVU0RDQUQuRk9SRVgiOiJVUyBEb2xsYXIgLyBDYW5hZGlhbiBEb2xsYXIiLCJVU0RDSEYuRk9SRVgiOiJVUyBEb2xsYXIgLyBTd2lzcyBGcmFuYyJ9fSwiZXhwIjoxNjcwNDk1NzgwLCJzdWIiOiJhY2Nlc3MifQ.83LvsTL0c1lpHAeVtUOoXp8knNrGeqQ0FXbvigAgsIo"
        id="MarketOverview"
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

export default MarketOverview;

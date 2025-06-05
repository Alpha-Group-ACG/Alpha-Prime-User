import { Flex } from "antd";
import React from "react";

const TickerTape = () => {
  return (
    <Flex className="ticker-tape" style={{ width: "100%" }}>
      <iframe
        title="Ticker Tape"
        name="TickerTape"
        src="https://darqube.com/external-embedding/ticker-tape?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJ3aWRnZXQiOnsiYXNzZXRfY2xhc3NlcyI6WyJJTkRFWEVTIiwiRk9SRVgiLCJDT01NT0RJVElFUyJdfSwid190eXBlIjoiVGlja2VyVGFwZSIsImZlX2NmZyI6eyJjbW9kZSI6MCwiZmNsciI6InJnYmEoMjU1LCAyNTUsIDI1NSwgMSkiLCJiZyI6InJnYmEoMjEsIDI1LCAzMCwgMSkiLCJoIjozNzMsInciOjExMDAsImFzeiI6dHJ1ZSwibG5nIjoiZW4iLCJjdHJsdCI6MSwiaGRpY24iOmZhbHNlLCJ3dG1WIjp7InR5cGUiOiJEYXJxdWJlIiwiZW5hYmxlZCI6dHJ1ZX0sImN0cmx2IjoxLCJzbWIiOlt7Im4iOiJFVVIvVVNEIiwidCI6IkVVUlVTRC5PQU5EQSJ9LHsibiI6IkdCUC9VU0QiLCJ0IjoiR0JQVVNELk9BTkRBIn0seyJuIjoiQlRDIiwidCI6IkJUQ1VTRFQuQklOQU5DRSJ9LHsibiI6IkVUSCIsInQiOiJFVEhVU0RULkJJTkFOQ0UifSx7Im4iOiJHb2xkIiwidCI6IlhBVVVTRC5PQU5EQSJ9LHsibiI6IlNpbHZlciIsInQiOiJYQUdVU0QuT0FOREEifSx7Im4iOiJBQVBMIiwidCI6IkFBUEwuVVMifSx7Im4iOiJUU0xBIiwidCI6IlRTTEEuVVMifSx7Im4iOiJNU0ZUIiwidCI6Ik1TRlQuVVMifSx7Im4iOiJBTVpOIiwidCI6IkFNWk4uVVMifSx7Im4iOiJVU0QvSlBZIiwidCI6IlVTREpQWS5PQU5EQSJ9XSwib3BuIjp0cnVlfSwiZXhwIjoxNjcwNDk2MjA0LCJzdWIiOiJhY2Nlc3MifQ.Sm_6-xjC34k97aTvj6D4wk7ufva_Pp_aBg8wSciDbRI"
        id="TickerTape"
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

export default TickerTape;

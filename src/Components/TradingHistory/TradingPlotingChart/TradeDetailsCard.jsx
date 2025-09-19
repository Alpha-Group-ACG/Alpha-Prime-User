import React from "react";
import "./TradeDetailsCard.scss";
import { formatDateInTimeZone, FormatUSD } from "../../../utils/helpers/string";
export const getProfitColor = (profit) => {
  return profit >= 0 ? "#4caf50" : "#f44336";
};
const TradeDetailsCard = ({ trade }) => {
  const getTradeSideIcon = (side) => {
    return side === "BUY" || side === 1
      ? "↗️ BUY"
      : side === "SELL" || side === 2
      ? "↘️ Sell"
      : "";
  };

  return (
    <div className="trade-card-info">
      {/* Header/Summary Section */}
      <div className="trade-summary">
        <table className="trade-summary-table">
          <thead>
            <tr>
              <th>Type</th>
              <th>Date</th>
              <th>Volume</th>
              <th>Symbol</th>
              <th>PnL</th>
              <th>Duration</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>{getTradeSideIcon(trade?.in_action)}</td>
              <td>
                {formatDateInTimeZone(trade?.date, "DD MM YYYY, h:mm:ss a")}
              </td>
              <td>{trade?.volume}</td>
              <td>{trade?.symbol}</td>
              <td style={{ color: getProfitColor(trade?.pnl || 0) }}>
                {FormatUSD(trade?.pnl || 0)}
              </td>

              <td>{trade.trade_duration}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="trade-details">
        {/* $ Price Panel */}
        <div className="trade-section">
          <h4>$ Price</h4>
          <p>
            <strong>Type:</strong> {trade?.in_action}
          </p>
          <p>
            <strong>Open:</strong> {FormatUSD(trade?.open_price)}
          </p>
          <p>
            <strong>Close:</strong> {FormatUSD(trade?.close_price)}
          </p>
        </div>

        {/* Results Panel */}
        <div className="trade-section">
          <h4>✔ Results</h4>
          <p>
            <strong>Gross profit:</strong>{" "}
            <span style={{ color: getProfitColor(trade?.pnl || 0) }}>
              {FormatUSD(trade?.pnl || 0)}
            </span>
          </p>
          <p>
            <strong>Swap:</strong> {FormatUSD(trade?.swap || 0)}
          </p>
          <p>
            <strong>Comm.:</strong> {FormatUSD(trade?.commission || 0)}
          </p>
          <p>
            <strong>Net profit:</strong>{" "}
            <span style={{ color: getProfitColor(trade?.pnl || 0) }}>
              {FormatUSD(trade?.pnl || 0)}
            </span>
          </p>
        </div>

        {/* Time Panel */}
        <div className="trade-section">
          <h4>🕛Time</h4>
          <p>
            <strong>Open:</strong>{" "}
            {formatDateInTimeZone(trade?.open_time, "DD MM YYYY, h:mm:ss a")}
          </p>
          <p>
            <strong>Closed:</strong>{" "}
            {formatDateInTimeZone(trade?.close_time, "DD MM YYYY, h:mm:ss a")}
          </p>
        </div>

        {/* Trade Stats Panel */}
        <div className="trade-section">
          <h4>📈 Trade Stats ⓘ</h4>
          <p>
            <strong>MAE Pip:</strong>{" "}
            {trade?.maePip != null ? Number(trade.maePip).toFixed(2) : "-"}
          </p>
          <p>
            <strong>MAE:</strong>{" "}
            {trade?.maePrice != null ? FormatUSD(trade.maePrice) : "-"}
          </p>
          <p>
            <strong>MAE Time:</strong>{" "}
            {trade?.maeTime
              ? formatDateInTimeZone(trade.maeTime, "DD MM YYYY, h:mm:ss a")
              : "-"}
          </p>
          <p>
            <strong>MFE Pip:</strong>{" "}
            {trade?.mfePip != null ? Number(trade.mfePip).toFixed(2) : "-"}
          </p>
          <p>
            <strong>MFE:</strong>{" "}
            {trade?.mfePrice != null ? FormatUSD(trade.mfePrice) : "-"}
          </p>
          <p>
            <strong>MFE Time:</strong>
            {trade?.mfeTime
              ? formatDateInTimeZone(trade.mfeTime, "DD MM YYYY, h:mm:ss a")
              : "-"}
          </p>
        </div>
      </div>
    </div>
  );
};

export default TradeDetailsCard;

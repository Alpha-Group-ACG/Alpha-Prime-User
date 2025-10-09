import "./TradeDetailsCard.scss";
import { formatDateInTimeZone, FormatUSD } from "../../../utils/helpers/string";
import moment from "moment";
import { getTradeLongShort } from "./CandleStickChart";
export const getProfitColor = (profit) => {
  return profit >= 0 ? "#4caf50" : "#f44336";
};
const TradeDetailsCard = ({ trade, maeMfedetails }) => {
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
              <td>
                {getTradeSideIcon(trade?.in_action) +
                  " - " +
                  getTradeLongShort(trade?.in_action)}
              </td>
              <td>
                {trade?.date
                  ? moment.utc(trade.date).format("DD-MM-YYYY, h:mm:ss a")
                  : "-"}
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
            {trade?.open_time
              ? formatDateInTimeZone(trade.open_time, "DD/MM/YYYY, h:mm:ss a")
              : "-"}
          </p>
          <p>
            <strong>Closed:</strong>{" "}
            {trade?.close_time
              ? formatDateInTimeZone(trade.close_time, "DD/MM/YYYY, h:mm:ss a")
              : "-"}
          </p>
        </div>

        {/* Trade Stats Panel */}
        <div className="trade-section">
          <h4>📈 Trade Stats ⓘ</h4>
          <p>
            <strong>MAE Pip:</strong>{" "}
            {maeMfedetails?.mae_pips != null
              ? Number(maeMfedetails.mae_pips).toFixed(2)
              : "-"}
          </p>
          <p>
            <strong>MAE:</strong>{" "}
            {maeMfedetails?.mae != null ? FormatUSD(maeMfedetails.mae) : "-"}
          </p>
          <p>
            <strong>MAE Time:</strong>{" "}
            {maeMfedetails?.mae_time
              ? formatDateInTimeZone(
                  maeMfedetails.mae_time,
                  "DD/MM/YYYY, h:mm:ss a"
                )
              : "-"}
          </p>
          <p>
            <strong>MFE Pip:</strong>{" "}
            {maeMfedetails?.mfe_pips != null
              ? Number(maeMfedetails.mfe_pips).toFixed(2)
              : "-"}
          </p>
          <p>
            <strong>MFE:</strong>{" "}
            {maeMfedetails?.mfe != null ? FormatUSD(maeMfedetails?.mfe) : "-"}
          </p>
          <p>
            <strong>MFE Time:</strong>
            {maeMfedetails?.mfe_time
              ? formatDateInTimeZone(
                  maeMfedetails.mfe_time,
                  "DD/MM/YYYY, h:mm:ss a"
                )
              : "-"}
          </p>
        </div>
      </div>
    </div>
  );
};

export default TradeDetailsCard;

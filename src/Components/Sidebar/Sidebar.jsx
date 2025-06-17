import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { Tooltip } from "antd";
import "./Sidebar.scss";
import logo from "../../Assets/Images/Logo.png";
import AccountMetrics from "../../Assets/Icons/Account-Matrix.svg";
import AccountAnalysis from "../../Assets/Icons/Account-Analysis.svg";
import TradingViewChart from "../../Assets/Icons/Trading-View-Chart.svg";
import Journaling from "../../Assets/Icons/Journaling.svg";
import TradingObjective from "../../Assets/Icons/Trading-Objective.svg";
import TradingHistory from "../../Assets/Icons/Trading-History.svg";
import PayoutRequest from "../../Assets/Icons/Payout-Request.svg";
import Trademate from "../../Assets/Icons/Trademate.svg";
import AccountTracker from "../../Assets/Icons/Account-Tracker.svg";
import logout from "../../Assets/Icons/LogoutIcon.svg";
import { deAuthenticates } from "../../utils/redux/deAuthenticater";
import { useDispatch } from "react-redux";

const sidebarItems = [
  {
    to: "/account-metrics",
    label: "Account Metrics",
    icon: AccountMetrics,
    activeIcon: AccountMetrics,
  },
  {
    to: "/account-analysis",
    label: "Account Analysis",
    icon: AccountAnalysis,
    activeIcon: AccountAnalysis,
  },
  {
    to: "/trading-view-chart",
    label: "Trading View Chart",
    icon: TradingViewChart,
    activeIcon: TradingViewChart,
  },
  {
    to: "/journaling",
    label: "Journaling",
    icon: Journaling,
    activeIcon: Journaling,
  },
  // {
  //   to: "/trading-objective",
  //   label: "Trading Objective",
  //   icon: TradingObjective,
  //   activeIcon: TradingObjective,
  // },
  {
    to: "/trading-history",
    label: "Trading History",
    icon: TradingHistory,
    activeIcon: TradingHistory,
  },
  {
    to: "/payout-request",
    label: "Payout Request",
    icon: PayoutRequest,
    activeIcon: PayoutRequest,
  },
  {
    to: "/trademate",
    label: "Trademate",
    icon: Trademate,
    activeIcon: Trademate,
  },
  {
    to: "/account-tracker",
    label: "Account Tracker",
    icon: AccountTracker,
    activeIcon: AccountTracker,
  },
  {
    to: "/profile",
    label: "Profile",
    icon: AccountTracker,
    activeIcon: AccountTracker,
  },
];
function Sidebar({ isCollapsed }) {
  const location = useLocation();
const dispatch = useDispatch();

  const [hoveredIndex, setHoveredIndex] = useState(null);

  const isActive = (path) => {
    if (location.pathname === "/" && path === "/account-metrics") return true;
    return (
      location.pathname === path || location.pathname.startsWith(`${path}/`)
    );
  };

  return (
    <div className={`sidebar-main-2 ${isCollapsed ? "collapsed" : ""}`}>
      <div className="sidebar-item-list">
        <Link to="/">
          <div className="logo">
            <img src={logo} alt="logo" />
          </div>
        </Link>

        {sidebarItems.map((item, index) => {
          const active = isActive(item.to);

          return (
            <Link
              to={item.to}
              key={index}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <Tooltip title={isCollapsed ? item.label : ""} placement="right">
                <div className={`sidebar-item ${active ? "active" : ""}`}>
                  <img
                    src={
                      // active || hoveredIndex === index
                      // ? item.activeIcon
                      item.icon
                    }
                    alt={item.label}
                  />
                  {!isCollapsed && <p className="items-list">{item.label}</p>}
                </div>
              </Tooltip>
            </Link>
          );
        })}
      </div>

      <Link>
        <div
          onClick={() => deAuthenticates(dispatch)}
          className={`sidebar-item2 ${isCollapsed ? "collapsed" : ""}`}
        >
          <img src={logout} alt="logout" />
          {!isCollapsed && <p className="items-list2">Logout</p>}
        </div>
      </Link>
    </div>
  );
}

export default Sidebar;

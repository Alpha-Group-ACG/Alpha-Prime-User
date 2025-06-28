import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { Tooltip } from "antd";
import "./Sidebar.scss";
import logo from "../../Assets/Images/Logo.png";
import AccountMetrics from "../../Assets/Icons/Account-Matrix.svg";
import AccountList from "../../Assets/Icons/Account-List.svg";
import AccountAnalysis from "../../Assets/Icons/Account-Analysis.svg";
import Journaling from "../../Assets/Icons/Journaling.svg";
import PayoutRequest from "../../Assets/Icons/Payout-Request.svg";
import Trademate from "../../Assets/Icons/Trademate.svg";
import AccountTracker from "../../Assets/Icons/Account-Tracker.svg";
import logout from "../../Assets/Icons/LogoutIcon.svg";
import { deAuthenticates } from "../../utils/redux/deAuthenticater";
import { useDispatch, useSelector } from "react-redux";

export const sidebarItems = [
  {
    to: "/",
    label: "Account List",
    icon: AccountList,
    activeIcon: AccountList,
  },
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
    to: "/journaling",
    label: "Journaling",
    icon: Journaling,
    activeIcon: Journaling,
  },
  {
    to: "/payout-request",
    label: "Payout Request",
    icon: PayoutRequest,
    activeIcon: PayoutRequest,
  },
  // {
  //   to: "/trademate",
  //   label: "Trademate",
  //   icon: Trademate,
  //   activeIcon: Trademate,
  // },
  {
    to: "/account-tracker",
    label: "Account Tracker",
    icon: AccountTracker,
    activeIcon: AccountTracker,
  },
  // {
  //   to: "/profile",
  //   label: "Profile",
  //   icon: AccountTracker,
  //   activeIcon: AccountTracker,
  // },
];

function Sidebar({ isCollapsed }) {
  const location = useLocation();
  const dispatch = useDispatch();
  const { loginIds } = useSelector((state) => state.accountMetrics)

  const isActive = (path) => {
    if (location.pathname === "/" && path === "/account-list") return true;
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

        {(loginIds && loginIds.length === 0
          ? sidebarItems.filter(
            (item) =>
              item.label !== "Account Metrics" &&
              item.label !== "Account Analysis"
          )
          : sidebarItems
        ).map((item, index) => {
          const active = isActive(item.to);

          return (
            <Link
              to={item.to}
              key={index}

            >
              {isCollapsed ? (
                <Tooltip title={item.label} placement="right">
                  <div className={`sidebar-item ${active ? "active" : ""}`}>
                    <img src={item.icon} alt={item.label} />
                  </div>
                </Tooltip>
              ) : (
                <div className={`sidebar-item ${active ? "active" : ""}`}>
                  <img src={item.icon} alt={item.label} />
                  <p className="items-list">{item.label}</p>
                </div>
              )}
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

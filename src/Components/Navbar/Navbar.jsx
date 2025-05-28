import React, { useState } from "react";
import "./Navbar.scss";
import { Link, useLocation } from "react-router-dom";
import AccountMetrics from "../../Assets/Icons/Account-Matrix.svg";
import AccountAnalysis from "../../Assets/Icons/Account-Analysis.svg";
import TradingViewChart from "../../Assets/Icons/Trading-View-Chart.svg";
import Journaling from "../../Assets/Icons/Journaling.svg";
import TradingObjective from "../../Assets/Icons/Trading-Objective.svg";
import TradingHistory from "../../Assets/Icons/Trading-History.svg";
import PayoutRequest from "../../Assets/Icons/Payout-Request.svg";
import Trademate from "../../Assets/Icons/Trademate.svg"
import AccountTracker from "../../Assets/Icons/Account-Tracker.svg"


import { Card, Flex, Typography } from "antd";
import { Avatar } from "antd";

const { Text, Title } = Typography;
// import InputField from "../../ReusableComponents/InputField/InputFiled";

const Navbar = ({ headerName }) => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation(); // 👈 To get current route

  const closeSidebar = () => setIsOpen(false);
  //   const { currentUser } = useSelector((state) => state.auth);

  const navItems = [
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
     {
      to: "/trading-objective",
      label: "Trading Objective",
      icon: TradingObjective,
      activeIcon: TradingObjective,
    },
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
  ];

  return (
    <>
      <Flex className="navbar-container">
        <Title level={1} className="navbar-headername">
          {" "}
          {headerName}
        </Title>

        <Flex className="user-account">
          <Avatar size="large" src="https://i.pravatar.cc/300" />
          <Text className="username">Esther Howard</Text>
        </Flex>

        {/* ----------------------------     hamburger----------------------------------------- */}
        {/* <Card className="mobile-header-hamburger">
          <button className="hamburger-btn" onClick={() => setIsOpen(!isOpen)}>
            <span className="bar"></span>
            <span className="bar"></span>
            <span className="bar"></span>
          </button>
        </Card> */}
      </Flex>
      {/* <InputField /> */}
      <div className={`mobile-sidebar ${isOpen ? "open" : ""}`}>
        <button className="close-btn" onClick={closeSidebar}>
          &times;
        </button>
        <Flex className="nav-sidebar">
          {navItems.map((item) => (
            <Link to={item.to} key={item.to} onClick={closeSidebar}>
              <div
                className={`sidebar-item ${
                  location.pathname === item.to ||
                  (item.to === "/revenue-overview" && location.pathname === "/")
                    ? "active"
                    : ""
                }`}
              >
                {/* <img src={item.icon} alt={item.label} /> */}
                <img
                  src={
                    location.pathname === item.to ||
                    (item.to === "/revenue-overview" &&
                      location.pathname === "/")
                      ? item.activeIcon
                      : item.defaultIcon
                  }
                  alt={item.label}
                />
                <Text className="navbar-item-label">{item.label}</Text>
              </div>
            </Link>
          ))}
        </Flex>
      </div>
    </>
  );
};

export default Navbar;

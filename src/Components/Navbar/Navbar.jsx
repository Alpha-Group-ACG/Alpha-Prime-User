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
import Trademate from "../../Assets/Icons/Trademate.svg";
import AccountTracker from "../../Assets/Icons/Account-Tracker.svg";
import logout from "../../Assets/Icons/LogoutIcon.svg";
import lightThemeIcon from "../../Assets/Icons/LightModeIcon.svg";
import darkThemeIcon from "../../Assets/Icons/DarkModeIcon.svg";
import lightThemeSearchIcon from "../../Assets/Icons/LightModeSearchIcon.svg";
import darkThemeSearchIcon from "../../Assets/Icons/DarkModeSearchIcon.svg";

import { Card, Flex, Typography, Avatar } from "antd";
import { useTheme } from "../../Context/ThemeContext"; // ✅ Import useTheme
import SearchBar from "../../ReusableComponents/SearchBar/SearchBar";

const { Text, Title } = Typography;

const Navbar = ({ headerName }) => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { darkMode, toggleTheme } = useTheme(); // ✅ Use global theme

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
    {
      to: "/",
      label: "Logout",
      icon: logout,
      activeIcon: logout,
    },
  ];

  const closeSidebar = () => setIsOpen(false);

  return (
    <>
      <Flex className="navbar-container">
        <Title level={1} className="navbar-headername">
          {headerName}
        </Title>
        <div className="rightCorner">
          {/* <SearchBar /> */}
          <Flex className="search-icon">
            <img
              src={
                darkMode === "light-mode"
                  ? lightThemeSearchIcon
                  : darkThemeSearchIcon
              }
              alt="Search"
              style={{ width: 24, height: 24 }}
            />
          </Flex>

          <Flex className="modes" align="center">
            <button
              onClick={toggleTheme}
              className="theme-toggle-btn"
              style={{
                backgroundColor:
                  darkMode === "light-mode" ? "#fdfbee" : "#120e04",
              }}
              aria-label="Toggle dark/light mode"
            >
              <img
                src={darkMode === "light-mode" ? lightThemeIcon : darkThemeIcon}
                alt="Toggle theme"
                style={{ width: 24, height: 24 }}
              />
            </button>
          </Flex>

          <Flex className="user-account">
            <Avatar size="large" src="https://i.pravatar.cc/300" />
            <Text className="username">Esther Howard</Text>
          </Flex>

          {/* Mobile hamburger menu */}
          <Card className="mobile-header-hamburger">
            <button
              className="hamburger-btn"
              onClick={() => setIsOpen(!isOpen)}
            >
              <span className="bar"></span>
              <span className="bar"></span>
              <span className="bar"></span>
            </button>
          </Card>
        </div>
      </Flex>

      {/* Mobile sidebar */}
      <div className={`mobile-sidebar ${isOpen ? "open" : ""}`}>
        <button className="close-btn" onClick={closeSidebar}>
          &times;
        </button>
        <Flex className="nav-sidebar">
          {navItems.map((item, index) => {
            const isActive =
              location.pathname === item.to ||
              (item.to === "/account-metrics" && location.pathname === "/");

            return (
              <Link to={item.to} key={item.to} onClick={closeSidebar}>
                <div className={`sidebar-item ${isActive ? "active" : ""}`}>
                  <img
                    src={isActive ? item.activeIcon : item.icon}
                    // alt={item.label}
                  />
                  <Text className="navbar-item-label">{item.label}</Text>
                </div>
              </Link>
            );
          })}
        </Flex>
      </div>
    </>
  );
};

export default Navbar;

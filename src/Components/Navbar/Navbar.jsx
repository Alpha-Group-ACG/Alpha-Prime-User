import React, { useState } from "react";
import "./Navbar.scss";
import { Link, useLocation } from "react-router-dom";

import AccountMetrics from "../../Assets/Icons/Account-Matrix.svg";
import AccountAnalysis from "../../Assets/Icons/Account-Analysis.svg";
import Journaling from "../../Assets/Icons/Journaling.svg";
import PayoutRequest from "../../Assets/Icons/Payout-Request.svg";
import Trademate from "../../Assets/Icons/Trademate.svg";
import AccountTracker from "../../Assets/Icons/Account-Tracker.svg";
import logout from "../../Assets/Icons/LogoutIcon.svg";
import lightThemeIcon from "../../Assets/Icons/LightModeIcon.svg";
import darkThemeIcon from "../../Assets/Icons/DarkModeIcon.svg";
import lightThemeSearchIcon from "../../Assets/Icons/LightModeSearchIcon.svg";
import AccountList from "../../Assets/Icons/Account-List.svg";
import darkThemeSearchIcon from "../../Assets/Icons/DarkModeSearchIcon.svg";
import { UserOutlined } from "@ant-design/icons";

import { Card, Flex, Typography, Avatar } from "antd";
import { useTheme } from "../../Context/ThemeContext"; // ✅ Import useTheme
import SearchBar from "../../ReusableComponents/SearchBar/SearchBar";
import CommandSearch from "../../ReusableComponents/CommandSearch/CommandSearch";
import { deAuthenticates } from "../../utils/redux/deAuthenticater";
import { useDispatch, useSelector } from "react-redux";
import { sidebarItems } from "../Sidebar/Sidebar";
import Logo from "../../Assets/Images/Logo.png";

const { Text, Title } = Typography;

const Navbar = ({ headerName }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isCommandSearchOpen, setIsCommandSearchOpen] = useState(false);
  const location = useLocation();
  const { darkMode, toggleTheme } = useTheme(); // ✅ Use global theme
  const dispatch = useDispatch();

  const navItems = sidebarItems;
  const closeSidebar = () => setIsOpen(false);
  const { currentUser } = useSelector((state) => state.auth);

  const openCommandSearch = () => {
    setIsCommandSearchOpen(true);
  };

  const closeCommandSearch = () => {
    setIsCommandSearchOpen(false);
  };

  return (
    <>
      <Flex className="navbar-container">
        <Title level={1} className="navbar-headername">
          {headerName}
        </Title>
        <div className="rightCorner">
          {/* <SearchBar /> */}
          <Flex className="search-icon" onClick={openCommandSearch} style={{ cursor: 'pointer' }}>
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

          <Link to="/profile/general">
            <Flex className="user-account" style={{ cursor: "pointer" }}>
              {/* <Avatar size="large" src="https://i.pravatar.cc/300" /> */}
              <Avatar size="large" className="avatar" icon={<UserOutlined />} />
              <Text className="username">{currentUser?.fullname}</Text>
            </Flex>
          </Link>

          {/* Mobile hamburger menu */}
          <Card className="mobile-header-hamburger">
            <button
              className="hamburger-btn"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle navigation menu"
            >
              <span className="bar"></span>
              <span className="bar"></span>
              <span className="bar"></span>
            </button>
          </Card>
        </div>
      </Flex>

      {/* Command Search Component */}
      <CommandSearch 
        isOpen={isCommandSearchOpen} 
        onClose={closeCommandSearch} 
      />

      {/* Mobile sidebar */}
      <div className={`mobile-sidebar ${isOpen ? "open" : ""}`}>
        <div className="logo-and-button">
          <img src={Logo} alt="Logo" />
          <button className="close-btn" onClick={closeSidebar}>
            &times;
          </button>
        </div>
        <Flex className="nav-sidebar">
          {navItems.map((item, index) => {
            const isActive =
              location.pathname === item.to ||
              (item.to === "/account-list" && location.pathname === "/");

            return (
              <Link to={item.to} key={item.to} onClick={closeSidebar}>
                <div className={`sidebar-item ${isActive ? "active" : ""}`}>
                  <img
                    src={isActive ? item.activeIcon : item.icon}
                    alt={item.label}
                  />
                  <Text className="navbar-item-label">{item.label}</Text>
                </div>
              </Link>
            );
          })}
          <div
            className="sidebar-item logout-item"
            onClick={() => {
              deAuthenticates(dispatch);
              setIsOpen(false);
            }}
            style={{ cursor: "pointer", marginTop: 20 }}
          >
            <img src={logout} alt="logout" style={{ width: 24, height: 24 }} />
            <Text className="navbar-item-label" style={{ marginLeft: 8 }}>
              Logout
            </Text>
          </div>
        </Flex>
      </div>
    </>
  );
};

export default Navbar;

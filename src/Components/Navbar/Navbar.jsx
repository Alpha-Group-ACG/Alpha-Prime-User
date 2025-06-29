import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import "./Navbar.scss";
import { UserOutlined } from "@ant-design/icons";
import darkThemeIcon from "../../Assets/Icons/DarkModeIcon.svg";
import darkThemeSearchIcon from "../../Assets/Icons/DarkModeSearchIcon.svg";
import lightThemeIcon from "../../Assets/Icons/LightModeIcon.svg";
import lightThemeSearchIcon from "../../Assets/Icons/LightModeSearchIcon.svg";
import logout from "../../Assets/Icons/LogoutIcon.svg";
import Profile from "../../Assets/Icons/profile.svg";
import { Avatar, Card, Flex, Typography } from "antd";
import { useDispatch, useSelector } from "react-redux";
import Logo from "../../Assets/Images/Logo.png";
import { useTheme } from "../../Context/ThemeContext"; // ✅ Import useTheme
import CommandSearch from "../../ReusableComponents/CommandSearch/CommandSearch";
import { deAuthenticates } from "../../utils/redux/deAuthenticater";
import { sidebarItems } from "../Sidebar/Sidebar";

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
          <Flex
            className="search-icon"
            onClick={openCommandSearch}
            style={{ cursor: "pointer" }}
          >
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
            console.log(
              "itemitem",
              item,
              location.pathname.startsWith(item.to)
            );
            const isActive =
              (item.to === "/" && location.pathname === "/") ||
              (item.to !== "/" && location.pathname.startsWith(item.to));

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
          <Link to={"/profile"} key={"profile"}>
            <div
              className={`sidebar-item ${
                location.pathname.includes("profile") ? "active" : ""
              }`}
              onClick={closeSidebar}
            >
              <img src={Profile} alt="Profile" />
              <Text className="navbar-item-label">Profile</Text>
            </div>
          </Link>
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

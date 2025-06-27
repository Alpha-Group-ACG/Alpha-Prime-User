import React, { useState } from "react";
import { Layout } from "antd";
import { Outlet } from "react-router-dom";
import Navbar from "../Components/Navbar/Navbar";
import Sidebar from "../Components/Sidebar/Sidebar";
import { ThemeProvider } from "../Context/ThemeContext"; // ✅ import context
import "./PageLayout.scss";

const { Sider, Header, Content } = Layout;

const PageLayout = ({ headerName, children }) => {
  const [collapsed, setCollapsed] = useState(true);

  return (
    <div className="layout-main">
      <Layout className={`page-layout ${collapsed ? "col" : "exp"}`}>
        <Sider
          width={220}
          collapsible
          collapsed={collapsed}
          onCollapse={setCollapsed}
          collapsedWidth={80}
          className="page-layout__sider"
        >
          <Sidebar isCollapsed={collapsed} />
        </Sider>

        <Layout>
          <Header className="page-layout__header">
            <Navbar headerName={headerName} />
          </Header>

          <Content className="page-layout__content">
            {children || <Outlet />}
          </Content>
        </Layout>
      </Layout>
    </div>
  );
};

export default PageLayout;

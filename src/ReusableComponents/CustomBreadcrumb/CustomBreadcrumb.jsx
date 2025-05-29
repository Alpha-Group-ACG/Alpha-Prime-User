import { Breadcrumb, ConfigProvider, Flex } from "antd";
import "./CustomBreadcrumb.scss";
import separatorWhite from "../../Assets/Icons/seperator-white.svg";
import separatorDark from "../../Assets/Icons/seperator-dark.svg";
import { useTheme } from "../../Context/ThemeContext";

const CustomBreadcrumb = ({ items = [] }) => {
  const { darkMode } = useTheme();
  const isDark = darkMode === "dark-mode";

  return (
    <Flex className="breadcrumb">
      <ConfigProvider
        theme={{
          components: {
            Breadcrumb: {
              lastItemColor: "#fff",
              itemColor: "#fff",
              separatorColor: "#fff",
              fontFamily: "Manrope",
              fontSize: 20,
              iconFontSize: 20,
            },
          },
        }}
      >
        <Breadcrumb
          separator={
            <img
              className="breadcrumb-separator"
              src={isDark ? separatorWhite : separatorDark}
              alt=">"
            />
          }
          items={items}
        />
      </ConfigProvider>
    </Flex>
  );
};

export default CustomBreadcrumb;

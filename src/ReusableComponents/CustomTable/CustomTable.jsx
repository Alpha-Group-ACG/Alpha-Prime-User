import React, { useState, useEffect } from "react";
import { ConfigProvider, Table, Flex, Pagination, Select } from "antd";
import "./CustomTable.scss";
import prev from "../../Assets/Icons/previous-arrow.svg";
import next from "../../Assets/Icons/next arrow.svg";
import { ReactComponent as Down } from "../../Assets/Icons/Expand-downarrow.svg";
import { ReactComponent as Up } from "../../Assets/Icons/Expand-Uparrow.svg";
import { ReactComponent as DownBlack } from "../../Assets/Icons/blackExpandDown.svg";
import { ReactComponent as UpBlack } from "../../Assets/Icons/blackExpandUp.svg";
import { useTheme } from "../../Context/ThemeContext";

const CustomTable = ({
  serverSide = false,
  triggerChange = () => {},
  data = [],
  columns = [],
  totalItems,
  pageSize: propPageSize,
  setPageSize: propSetPageSize = () => {},
  CurrentPageNo: propCurrentPageNo,
  rowId = "key",
  onRowSelectionChange,
  showTotalRow = false,
  totalColumns = [],
  totalText = "Total",
  enablePagination = true,
  enableRowSelection = false,
  expandedRowRender = null,
  defaultExpandedRowKeys = [],
  rowClassName,
}) => {
  const [pagination, setPagination] = useState({
    current: propCurrentPageNo || 1,
    pageSize: propPageSize || 10,
    total: serverSide ? totalItems : Array.isArray(data) ? data.length : 0,
  });

  const [selectedRowKeys, setSelectedRowKeys] = useState([]);

  const { darkMode } = useTheme();
  const isDark = darkMode === "dark-mode";

  // Ensure data is always an array
  const validData = Array.isArray(data) ? data : [];

  useEffect(() => {
    if (serverSide) {
      setPagination((prev) => ({
        ...prev,
        current: propCurrentPageNo || 1,
        pageSize: propPageSize || 10,
        total: totalItems,
      }));
    } else {
      setPagination((prev) => ({
        ...prev,
        total: validData.length,
      }));
    }
  }, [
    serverSide,
    validData.length,
    totalItems,
    propPageSize,
    propCurrentPageNo,
  ]);

  const handlePageChange = (page, pageSize) => {
    setPagination((prev) => ({
      ...prev,
      current: page,
      pageSize,
    }));

    if (serverSide) {
      propSetPageSize(pageSize);
      triggerChange(page, pageSize);
    }
  };

  const paginatedData = serverSide
    ? validData
    : validData.slice(
        (pagination.current - 1) * pagination.pageSize,
        pagination.current * pagination.pageSize
      );

  return (
    <Flex className="allTablesContainer" vertical>
      <ConfigProvider
        theme={{
          token: {
            colorText: "#fff",
            bodySortBg: "#000",
          },
          components: {
            Table: {
              headerBg: "#0e0a00",
              headerSplitColor: "transparent",
              bodySortBg: "#0e0a00",
            },
          },
        }}
      >
        <Table
          {...(enableRowSelection && {
            rowSelection: {
              selectedRowKeys: selectedRowKeys.filter((key) => key !== "total"),
              onChange: (selectedKeys, selectedRows) => {
                setSelectedRowKeys(selectedKeys);
                if (onRowSelectionChange) {
                  onRowSelectionChange(selectedKeys, selectedRows);
                }
              },
              getCheckboxProps: (record) => ({
                disabled: record.key === "total",
              }),
            },
          })}
          {...(expandedRowRender && {
            expandable: {
              expandedRowRender,
              defaultExpandedRowKeys,
              expandedRowClassName: () => "custom-expand-row",
              expandIcon: ({ expanded, onExpand, record }) => (
                <span
                  onClick={(e) => onExpand(record, e)}
                  className={`custom-expand-icon ${expanded ? "expanded" : ""}`}
                >
                  {expanded ? (
                    isDark ? (
                      <Up />
                    ) : (
                      <UpBlack />
                    )
                  ) : isDark ? (
                    <Down />
                  ) : (
                    <DownBlack />
                  )}
                </span>
              ),
            },
          })}
          columns={columns}
          dataSource={paginatedData}
          rowClassName={(record) => (rowClassName ? rowClassName(record) : "")}
          pagination={false}
          scroll={{
            y: "100%",
            x: "max-content",
          }}
          rowKey={rowId}
          size="large"
          scrollToFirstRowOnChange={true}
        />
      </ConfigProvider>

      {enablePagination && (
        <Flex
          className="custom-pagination-wrapper"
          justify="space-between"
          align="center"
        >
          <div className="pagination-total-text">
            {`${(pagination.current - 1) * pagination.pageSize + 1}–${Math.min(
              pagination.current * pagination.pageSize,
              pagination.total
            )} of ${pagination.total} items`}
          </div>

          <Pagination
            current={pagination.current}
            pageSize={pagination.pageSize}
            total={pagination.total}
            showSizeChanger={false}
            showQuickJumper={false}
            onChange={handlePageChange}
            itemRender={(page, type, originalElement) => {
              if (type === "prev") {
                return (
                  <span className="prev-next previous">
                    <img src={prev} alt="prev arrow" />
                    <span className="text"> </span>
                  </span>
                );
              }
              if (type === "next") {
                return (
                  <span className="prev-next next">
                    <span className="text"></span>
                    <img src={next} alt="next arrow" />
                  </span>
                );
              }
              return originalElement;
            }}
          />
          <Select
            value={pagination.pageSize}
            onChange={(size) => handlePageChange(1, size)}
            className="custom-page-size-select"
            options={[
              { value: 10, label: "10 / page" },
              { value: 20, label: "20 / page" },
              { value: 50, label: "50 / page" },
              { value: 100, label: "100 / page" },
            ]}
          />
        </Flex>
      )}
    </Flex>
  );
};

export default CustomTable;

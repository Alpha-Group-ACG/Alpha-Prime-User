import React, { useState, useEffect } from "react";
import { ConfigProvider, Table, Flex, Pagination, Select, Spin } from "antd";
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
  totalItems = 0,
  pageSize: propPageSize,
  setPageSize = () => {},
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
  loading = false,
  onSortChange = () => {},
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
    setPagination((prev) => ({
      ...prev,
      current: propCurrentPageNo || 1,
      pageSize: propPageSize || 10,
      total: serverSide ? totalItems : validData.length,
    }));
  }, [
    serverSide,
    validData.length,
    totalItems,
    propPageSize,
    propCurrentPageNo,
  ]);

  const handleTableChange = (pagination, filters, sorter) => {
    if (serverSide && sorter && sorter.field && sorter.order) {
      const sortOrder = sorter.order === "ascend" ? "asc" : "desc";
      onSortChange(sorter.field, sortOrder);
    }
  };

  const handlePageOrSizeChange = (page, pageSize) => {
    setPagination((prev) => ({
      ...prev,
      current: page,
      pageSize,
    }));
    if (serverSide) {
      triggerChange(page, pageSize);
    }
  };

  const paginatedData = serverSide
    ? validData
    : validData.slice(
        (pagination.current - 1) * pagination.pageSize,
        pagination.current * pagination.pageSize
      );

  // Append total row if enabled
  const dataSource = showTotalRow
    ? [
        ...paginatedData,
        {
          [rowId]: "total",
          ...totalColumns.reduce(
            (acc, col) => ({
              ...acc,
              [col.dataIndex]: col.render
                ? col.render(null, { [rowId]: "total" })
                : null,
            }),
            {}
          ),
        },
      ]
    : paginatedData;

  return (
    <Flex className="allTablesContainer" vertical>
      <ConfigProvider
        theme={{
          token: {
            colorText: isDark ? "#fff" : "#333",
            bodySortBg: isDark ? "#0e0a00" : "#fff",
          },
          components: {
            Table: {
              headerBg: isDark ? "#0e0a00" : "#f5f5f5",
              headerSplitColor: "transparent",
              bodySortBg: isDark ? "transparent" : "#fff",
            },
          },
        }}
      >
        <Spin spinning={loading}>
          <Table
            {...(enableRowSelection && {
              rowSelection: {
                selectedRowKeys: selectedRowKeys.filter(
                  (key) => key !== "total"
                ),
                onChange: (selectedKeys, selectedRows) => {
                  setSelectedRowKeys(selectedKeys);
                  if (onRowSelectionChange) {
                    onRowSelectionChange(selectedKeys, selectedRows);
                  }
                },
                getCheckboxProps: (record) => ({
                  disabled: record[rowId] === "total",
                }),
              },
            })}
            {...(expandedRowRender && {
              expandable: {
                expandedRowRender,
                defaultExpandedRowKeys,
                expandedRowClassName: () => "custom-expanded-row",
                expandIcon: ({ expanded, onExpand, record }) => (
                  <span
                    onClick={(e) => onExpand(record, e)}
                    className={`custom-expand-icon ${
                      expanded ? "expanded" : ""
                    }`}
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
            dataSource={dataSource}
            rowClassName={(record) =>
              record[rowId] === "total"
                ? "total-row"
                : rowClassName
                ? rowClassName(record)
                : ""
            }
            pagination={false}
            scroll={{
              y: "calc(100vh - 300px)",
              x: "max-content",
            }}
            rowKey={rowId}
            size="large"
            onChange={handleTableChange}
            scrollToFirstRowOnChange={true}
          />
        </Spin>
      </ConfigProvider>

      {enablePagination && pagination.total > 0 && (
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
            onChange={handlePageOrSizeChange}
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
            onChange={(size) => handlePageOrSizeChange(1, size)}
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

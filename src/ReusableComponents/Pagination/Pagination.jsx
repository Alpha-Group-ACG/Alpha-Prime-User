import { Flex, Pagination, Select } from "antd";
import React from "react";
import prev from "../../Assets/Icons/DabbleLeftArrow.svg";
import next from "../../Assets/Icons/DabbleRightArrow.svg";
import "./Pagination.scss";

const PaginationContainer = ({ params, count, setParams }) => {
  const handlePageOrSizeChange = (page, pageSize) => {
    setParams((prev) => ({ ...prev, page, page_size: pageSize }));
  };
  return (
    <Flex className="single-pagination" justify="space-between" align="center">
      <div className="pagination-total-text">
        {`${(params.page - 1) * params.page_size + 1}–${Math.min(
          params.page * params.page_size,
          count
        )} of ${count} items`}
      </div>

      <Pagination
        current={params.page}
        pageSize={params.page_size}
        total={count}
        showSizeChanger={false}
        showQuickJumper={false}
        onChange={handlePageOrSizeChange}
        itemRender={(page, type, originalElement) => {
          if (type === "prev") {
            return (
              <span className="prev-next previous">
                <img src={prev} alt="prev arrow" />
              </span>
            );
          }
          if (type === "next") {
            return (
              <span className="prev-next next">
                <img src={next} alt="next arrow" />
              </span>
            );
          }
          return originalElement;
        }}
      />
      <Select
        value={params.page_size}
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
  );
};

export default PaginationContainer;

import React, { useState } from "react";
import { Modal, Form, Input, Select, DatePicker, Radio, Flex } from "antd";
import "./AddTradeModal.scss";
import dayjs from "dayjs";

const { TextArea } = Input;
const { Option } = Select;

const AddTradeModal = ({ open, onClose }) => {
  const [form] = Form.useForm();

  const handleSubmit = () => {
    form.validateFields().then((values) => {
      console.log("Form Values:", values);
      onClose();
      form.resetFields();
    });
  };

  return (
    <Modal
      title="Create Trade Journal"
      footer={null}
      open={open}
      centered
      onCancel={onClose}
      wrapClassName="addTrade-modal-wrapper"
      className="addTrade-modal"
      onOk={handleSubmit}
      width={800}
    >
      <Form form={form} layout="vertical">
        <Flex wrap="wrap" gap="small">
          <Form.Item label="Date" name="date" style={{ flex: 1 }}>
            <DatePicker style={{ width: "100%" }} defaultValue={dayjs()} />
          </Form.Item>

          <Form.Item label="Symbol" name="symbol" style={{ flex: 1 }}>
            <Select placeholder="Select Symbol">
              <Option value="BTCUSD">BTCUSD</Option>
              <Option value="ETHUSD">ETHUSD</Option>
              {/* Add more options as needed */}
            </Select>
          </Form.Item>

          <Form.Item label="Trade Type" name="tradeType" style={{ flex: 1 }}>
            <Select placeholder="Select">
              <Option value="Buy">Buy</Option>
              <Option value="Sell">Sell</Option>
            </Select>
          </Form.Item>
        </Flex>

        <Form.Item label="Is this a Counter Trend Trade?" name="counterTrend">
          <Radio.Group>
            <Radio value="yes">Yes</Radio>
            <Radio value="no">No</Radio>
          </Radio.Group>
        </Form.Item>

        <Flex wrap="wrap" gap="small">
          <Form.Item label="Trigger" name="trigger" style={{ flex: 1 }}>
            <TextArea rows={2} />
          </Form.Item>

          <Form.Item
            label="Supporting Evidence"
            name="supportingEvidence"
            style={{ flex: 1 }}
          >
            <TextArea rows={2} />
          </Form.Item>

          <Form.Item
            label="Opposing Evidence"
            name="opposingEvidence"
            style={{ flex: 1 }}
          >
            <TextArea rows={2} />
          </Form.Item>
        </Flex>

        <Form.Item label="Heads Up" name="headsUp">
          <TextArea rows={2} />
        </Form.Item>

        <Flex wrap="wrap" gap="small">
          <Form.Item label="Profit" name="profit" style={{ flex: 1 }}>
            <Input />
          </Form.Item>
          <Form.Item label="Entry" name="entry" style={{ flex: 1 }}>
            <Input />
          </Form.Item>
        </Flex>

        <Flex wrap="wrap" gap="small">
          <Form.Item label="Entry Plan" name="entryPlan" style={{ flex: 1 }}>
            <Input />
          </Form.Item>
          <Form.Item label="Exit Plan" name="exitPlan" style={{ flex: 1 }}>
            <Input />
          </Form.Item>
        </Flex>

        <Flex wrap="wrap" gap="small">
          <Form.Item
            label="Max Stop Price"
            name="maxStopPrice"
            style={{ flex: 1 }}
          >
            <Input />
          </Form.Item>
          <Form.Item
            label="Exit Target/Trigger"
            name="exitTarget"
            style={{ flex: 1 }}
          >
            <Input />
          </Form.Item>
        </Flex>
      </Form>
    </Modal>
  );
};

export default AddTradeModal;

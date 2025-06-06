import React, { useState } from "react";
import {
  Modal,
  Form,
  Select,
  //   DatePicker,
  Radio,
  Rate,
  Flex,
  Typography,
} from "antd";
import "./AddTradeModal.scss";
import dayjs from "dayjs";
import SimpleDropdown from "../../../Dropdown/SimpleDropdown/SimpleDropdown";
import InputField from "../../../InputField/InputField";
import TextAreaField from "../../../TextAreaFiled/TextAreaField";
import NormalButton from "../../../Button/NormalButton/NormalButton";
import DatePicker from "../../../DatePicker/DatePicker";

const { Text } = Typography;

const { Option } = Select;

const AddTradeModal = ({ open, onClose }) => {
  const [form] = Form.useForm();
  const [action, setAction] = useState();
  const [systemRules, setSystemRules] = useState(3);
  const [fearAnxiety, setFearAnxiety] = useState(1);
  const [greedPride, setGreedPride] = useState(2);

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
      width={940}
      destroyOnClose
    >
      <Form form={form} layout="vertical" className="antTradeModal-form">
        <Flex className="addTradeModal-cont1">
          <Flex className="addTrade-date">
            <label className="addTrade-text"> Date </label>
            {/* <DatePicker
              className="addTrade-datepicker"
              defaultValue={dayjs()}
              style={{ width: "100%" }}
              getPopupContainer={(trigger) => trigger.parentNode} // Ensures popup stays scoped
            /> */}

            <DatePicker className="date-addTrade" />
          </Flex>
          {/* </Form.Item> */}

          {/* <Form.Item label="Symbol" name="symbol" style={{ flex: 1 }}>
            <Select placeholder="Select Symbol">
              <Option value="BTCUSD">BTCUSD</Option>
              <Option value="ETHUSD">ETHUSD</Option>
              Add more options as needed
            </Select>
          </Form.Item> */}

          <SimpleDropdown
            label="Symbol"
            placeholder="Select Symbol"
            value={action}
            onChange={(e) => setAction()}
            options={[
              { value: "English", label: "English" },
              { value: "Marathi", label: "Marathi" },
              { value: "Hindi", label: "Hindi" },
            ]}
            className="simple-dropdown"
          />

          {/* <Form.Item label="Trade Type" name="tradeType" style={{ flex: 1 }}>
            <Select placeholder="Select">
              <Option value="Buy">Buy</Option>
              <Option value="Sell">Sell</Option>
            </Select>
          </Form.Item> */}

          <SimpleDropdown
            label="Trade Type"
            placeholder="Select"
            value={action}
            onChange={(e) => setAction()}
            options={[
              { value: "Buy", label: "Buy" },
              { value: "Sell", label: "Sell" },
            ]}
            className="simple-dropdown"
          />
        </Flex>

        <Flex className="addTradeModal-cont2">
          <label className="addTrade-text">
            Is this a Counter Trend Trade?
          </label>
          <Radio.Group className="addTrade-radio">
            <Radio value="yes" className="radio-text">
              Yes
            </Radio>
            <Radio value="no" className="radio-text">
              No
            </Radio>
          </Radio.Group>
        </Flex>

        <Flex className="addTradeModal-cont3 textArea-addTrade">
          <TextAreaField
            label="Trigger"
            placeholder="Write....."
            minHeight={78}
            // value={comment}
            // onChange={(e) => setComment(e.target.value)}
            // error={comment.length > 200 ? "Too long!" : ""}
          />

          <TextAreaField
            label="Supporting Evidence"
            placeholder="Write....."
            minHeight={78}
            // value={comment}
            // onChange={(e) => setComment(e.target.value)}
            // error={comment.length > 200 ? "Too long!" : ""}
          />

          <TextAreaField
            label="Opposing Evidence"
            placeholder="Write....."
            minHeight={78}
            // value={comment}
            // onChange={(e) => setComment(e.target.value)}
            // error={comment.length > 200 ? "Too long!" : ""}
          />
        </Flex>

        <TextAreaField
          label="Heads Up"
          placeholder="Write....."
          minHeight={78}
          // value={comment}
          // onChange={(e) => setComment(e.target.value)}
          // error={comment.length > 200 ? "Too long!" : ""}
        />

        <Flex className="addTradeModal-cont3">
          <InputField
            label="Profit"
            placeholder="Write....."
            // value={}
            // onChange={}
          />

          <InputField
            label="Entry"
            placeholder="Write....."
            // value={}
            // onChange={}
          />
        </Flex>

        <Flex className="addTradeModal-cont4">
          <p className="addTrade-text">Entry Plan</p>

          <p className="addTrade-text">Exit Plan</p>
        </Flex>

        <Flex className="addTradeModal-cont3">
          <InputField
            label="Max Stop Price"
            placeholder="Write....."
            // value={}
            // onChange={}
          />

          <InputField
            label="Exit Target/ Trigger"
            placeholder="Write....."
            // value={}
            // onChange={}
          />
        </Flex>

        <Flex className="addTradeModal-cont3">
          <InputField
            label="Size"
            placeholder="Write....."
            // value={}
            // onChange={}
          />

          <InputField
            label="Time Stop"
            placeholder="Write....."
            // value={}
            // onChange={}
          />
        </Flex>

        <Flex className="addTradeModal-cont3">
          <InputField
            label="Max Loss"
            placeholder="Write....."
            // value={}
            // onChange={}
          />

          <InputField
            label="Est Risk/Reward"
            placeholder="Write....."
            // value={}
            // onChange={}
          />
        </Flex>

        <Flex className="addTradeModal-cont2">
          <label className="addTrade-text">Orders/Alerts Places</label>
          <Radio.Group className="addTrade-radio">
            <Radio value="yes" className="radio-text">
              Yes
            </Radio>
            <Radio value="no" className="radio-text">
              No
            </Radio>
          </Radio.Group>
        </Flex>

        <Flex className="rate-yourself-wrapper">
          <p className="addTrade-text">Rate Yourself</p>
          <Flex className="rate-row" gap="large" wrap="wrap">
            <Flex className="rate-block">
              <p className="addTrade-subtext">Follows system rules ?</p>
              <Rate
                allowHalf
                value={systemRules}
                onChange={setSystemRules}
                className="custom-rate"
              />
            </Flex>
            <Flex className="rate-block">
              <p className="addTrade-subtext">Results in fear/anxiety?</p>
              <Rate
                allowHalf
                value={fearAnxiety}
                onChange={setFearAnxiety}
                className="custom-rate"
              />
            </Flex>
            <Flex className="rate-block">
              <p className="addTrade-subtext">Spark ‘greed’ or ‘pride’?</p>
              <Rate
                allowHalf
                value={greedPride}
                onChange={setGreedPride}
                className="custom-rate"
              />
            </Flex>
          </Flex>
        </Flex>

        <Flex className="addTrade-submit-btn">
          <NormalButton
            text="Create Trade Journal"
            className="addTrade-btn"
            width="100%"
            enableLoader={true}
            //   onClick={showModal}
          />
        </Flex>
      </Form>
    </Modal>
  );
};

export default AddTradeModal;

import { Flex } from "antd";
import AuthForm from "../AuthForm/AuthForm";

const Signin = () => {
  return (
    <Flex className="sign-in-container">
      <AuthForm />
    </Flex>
  );
};

export default Signin;

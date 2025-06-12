import { Flex } from "antd";
import AuthForm from "../AuthForm/AuthForm";
import SignInForm from "../AuthForm/SignInForm";

const Signin = () => {
  return (
    <Flex className="sign-in-container">
      {/* <AuthForm /> */}
      <SignInForm/>
    </Flex>
  );
};

export default Signin;

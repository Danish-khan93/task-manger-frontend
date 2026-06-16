import loginImage from "../../../assets/auth-images/login-image.png";
import { CustomText } from "../../../components";
import LoginForm from "../component/LoginForm";
const Login = () => {
  return (
    <div className="grid grid-cols-2 w-screen h-screen">
      <div
        style={{
          backgroundImage: `url(${loginImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
        className="text-white py-4"
      >
        <div className="m-4 ">
          <CustomText variant="h3">FinTrack Pro</CustomText>
        </div>

        <div className="m-4 w-80 rounded-md bg-black/30 p-2 backdrop-blur-sm">
          <CustomText variant="p">
            "The transition to FinTrack Pro revolutionized how our family office
            manages diversified assets. The precision and clarity are
            unmatched."
          </CustomText>
        </div>
      </div>
      <div className="bg-white">
        <LoginForm />
      </div>
    </div>
  );
};

export default Login;

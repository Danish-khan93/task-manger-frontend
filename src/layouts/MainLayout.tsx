import { CustomButton, Topbar } from "../components";
import CustomText from "../components/CustomText";

const MainLayout = () => {
  const btnFun = () => {
    console.log("btn clicked");
  };

  return (
    <div className="grid grid-cols-12 h-screen">
      <div className="col-span-2 bg-amber-400">sidebar</div>
      <div className="col-span-10 bg-rose-300">
        <div className="">
          <Topbar />
        </div>
        <div>
          <CustomText variant="h1">MainLayout</CustomText>
          <CustomButton handleClick={btnFun} variant="icon">
            save
          </CustomButton>
          <CustomButton handleClick={btnFun} variant="IconWithText">
            save
          </CustomButton>
          <CustomButton handleClick={btnFun} variant="text">
            save
          </CustomButton>
        </div>
      </div>
    </div>
  );
};

export default MainLayout;

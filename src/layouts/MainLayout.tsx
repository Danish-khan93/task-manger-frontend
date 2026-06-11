import { Topbar } from "../components";
import CustomText from "../components/CustomText";

const MainLayout = () => {
  return (
    <div className="grid grid-cols-12 h-screen">
      <div className="col-span-2 bg-amber-400">sidebar</div>
      <div className="col-span-10 bg-rose-300">
        <div className="">
          <Topbar />
        </div>
        <div>
          <CustomText variant="h1">MainLayout</CustomText>
        </div>
      </div>
    </div>
  );
};

export default MainLayout;

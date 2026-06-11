import { CustomText, CustomPopover } from "./index";
const Topbar = () => {
  return (
    <div className=" shadow-lg h-16 bg-white flex items-center justify-between px-4">
      <div>
        <CustomText variant="h4">Task Manager</CustomText>
      </div>
      {/* the search function i will add in future  */}
      {/* <div>project search</div> */}
      <div>
        <CustomPopover variant="icon" iconName="notification">
          <div>Notification 1</div>
          <div>Notification 2</div>
          <div>Notification 3</div>
        </CustomPopover>
      </div>
    </div>
  );
};

export default Topbar;

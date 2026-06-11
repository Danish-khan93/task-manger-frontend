import type { iconsMap } from "../constants/icon";
import CustomButton from "./CustomButton";
import { useState, type FC } from "react";

type Props = {
  children: React.ReactNode;
  iconName: keyof typeof iconsMap;
  variant: "icon" | "text" | "IconWithText";
};

const CustomPopover: FC<Props> = (props) => {
  const { children, iconName, variant } = props;

  const [openPopover, setOpenPopover] = useState<boolean>(false);

  const handlePopover = () => {
    setOpenPopover((prev) => !prev);
  };

  return (
    <div className="relative">
      {/* button */}
      <CustomButton
        variant={variant}
        iconName={iconName}
        handleClick={handlePopover}
      />

      {/* paper popover  */}
      {openPopover && (
        <div className="w-48 h-auto bg-white shadow-lg rounded-md px-1 py-2 my-2 absolute right-0 border border-[#bcc1c8]">
          {children}
        </div>
      )}
    </div>
  );
};

export default CustomPopover;

import type { FC } from "react";
import CustomIcon from "./CustomIcon";
import type { iconsMap } from "../constants/icon";

type Props = {
  handleClick?: () => void;
  type?: "button" | "submit" | "reset";
  iconName: keyof typeof iconsMap;
  title?: React.ReactNode;
  variant: "icon" | "text" | "IconWithText";
  iconPosition?: "left" | "right";
};

const CustomButton: FC<Props> = (props) => {
  const {
    title,
    variant,
    handleClick,
    iconName,
    type = "button",
    iconPosition = "left",
  } = props;

  return (
    <button
      className={`commonBtn ${variant === "icon" ? "iconBtn" : "textBtn"}`}
      type={type}
      onClick={handleClick}
    >
      {variant === "icon" && <CustomIcon iconName={iconName} />}
      {variant === "IconWithText" && (
        <>
          {iconPosition === "left" && (
            <div>
              <CustomIcon iconName={iconName} />
            </div>
          )}

          <div>{title}</div>
          {iconPosition === "right" && (
            <div>
              <CustomIcon iconName={iconName} />
            </div>
          )}
        </>
      )}
      {variant === "text" && <div>{title}</div>}
    </button>
  );
};

export default CustomButton;

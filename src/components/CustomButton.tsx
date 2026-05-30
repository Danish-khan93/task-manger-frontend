import type { FC } from "react";
import CustomIcon from "./CustomIcon";

type Props = {
  children: React.ReactNode;
  variant: "icon" | "text" | "IconWithText";
  handleClick: () => void;
};
const CustomButton: FC<Props> = (props) => {
  const { children, variant, handleClick } = props;
  console.log(variant);

  return (
    <button
      className={`commonBtn ${variant === "icon" ? "iconBtn" : "textBtn"}`}
      onClick={handleClick}
    >
      {variant === "icon" && <CustomIcon iconName="eye" />}
      {variant === "IconWithText" && (
        <>
          <div>
            <CustomIcon iconName="eye" />
          </div>
          <div>{children}</div>
        </>
      )}
      {variant === "text" && <div>{children}</div>}
    </button>
  );
};

export default CustomButton;

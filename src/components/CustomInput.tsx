import { useState, type FC } from "react";
import { FaRegEyeSlash } from "react-icons/fa";
import { FaRegEye } from "react-icons/fa";
type Props = {
  label: string;
  name: string;
  type: "text" | "email" | "password" | "number";
  register: any;
};

const CustomInput: FC<Props> = (props) => {
  const { label, name, type = "text", register } = props;

  // password field icon state
  const [showPassword, setShowPassword] = useState<boolean>(false);

  return (
    <div className={"flex flex-col gap-1"}>
      <label className="label" htmlFor={name}>
        {label}
      </label>
      <div className={`input-box`}>
        <input
          {...register(name)}
          className="input"
          name={name}
          id={name}
          type={showPassword ? "text" : type}
        />
        {type === "password" && (
          <button
            className="mx-2 text-[#75777D]"
            onClick={() => {
              setShowPassword((preVal) => !preVal);
            }}
          >
            {showPassword ? <FaRegEye /> : <FaRegEyeSlash />}
          </button>
        )}
      </div>
    </div>
  );
};

export default CustomInput;

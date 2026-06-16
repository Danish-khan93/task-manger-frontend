import { CustomButton, CustomInput, CustomText } from "../../../components";
import { useForm } from "react-hook-form";
import type { SubmitHandler } from "react-hook-form";
import type { LOGINFORMTYPE } from "../authTypes";

const LoginForm = () => {
  const { register, handleSubmit } = useForm<LOGINFORMTYPE>();

  const onSubmit: SubmitHandler<LOGINFORMTYPE> = (data) => {
    console.log(data);
  };

  return (
    <div className="w-full h-full px-2 flex flex-col items-center justify-center">
      <CustomText variant="h1">Wellcome Back</CustomText>
      <CustomText variant="p">
        Access your financial intelligence dashboard
      </CustomText>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full max-w-sm flex flex-col gap-2"
      >
        <CustomInput
          label="Email"
          name="email"
          type="email"
          register={register}
        />
        <CustomInput
          label="Password"
          name="password"
          type="password"
          register={register}
        />
        <CustomButton
          iconPosition="right"
          variant="IconWithText"
          type="submit"
          title="Login"
          iconName="arrowRight"
        />
      </form>
    </div>
  );
};

export default LoginForm;

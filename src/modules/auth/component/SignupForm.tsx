import { useForm } from "react-hook-form";
import type { SubmitHandler } from "react-hook-form";
import { CustomButton, CustomInput, CustomText } from "../../../components";
import type { SIGNUPFORMTYPE } from "../authTypes";

const SignupForm = () => {
  // sign up form setup

  const { register, handleSubmit, watch } = useForm<SIGNUPFORMTYPE>({
    defaultValues: {
      fullName: "",
      email: "",
      password: "",
    },
  });

  const onSubmit: SubmitHandler<SIGNUPFORMTYPE> = (data: SIGNUPFORMTYPE) => {
    console.log(data);
  };

  const watchFullName = watch("fullName");
  console.log(watchFullName);

  return (
    <div className="w-full h-full px-2 flex flex-col items-center justify-center">
      <CustomText variant="h1">Create Your Account</CustomText>
      <CustomText variant="p">
        Start your Journey to financial intelligence
      </CustomText>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full max-w-sm flex flex-col gap-2"
      >
        <CustomInput
          label="Name"
          name="fullName"
          type="text"
          register={register}
        />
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
          title="Sign Up"
          iconName="arrowRight"
        />
      </form>
    </div>
  );
};

export default SignupForm;

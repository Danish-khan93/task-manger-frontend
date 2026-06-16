export type SIGNUPFORMTYPE = {
  fullName: string;
  email: string;
  password: string;
};

export type LOGINFORMTYPE = Omit<SIGNUPFORMTYPE, "fullName">;

export interface ILoginData {
  email: string;
  password: string;
}

export interface IForgotPassword {
  email: string;
}

export interface IUserProfileData {
  firstname: string;
  lastName: string;
}

export interface IVerifyOTP {
  email: string;
  code: string;
}

export interface IResetPassword {
  email: string;
  newPassword: string;
  code: string;
}

export interface IUpdateProfile {
  usersData: IUserProfileData;
}

export interface IChangePassword {
  oldPassword: string;
  newPassword: string;
  confirmPassword: string;
}

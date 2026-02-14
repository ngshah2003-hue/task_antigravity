import {
  type ILoginData,
  type IForgotPassword,
  type IUpdateProfile,
  type IChangePassword,
  type IResetPassword,
  type IVerifyOTP,
} from '../../types/request_data/auth';

export const APIJSON = {
  login: ({ email, password }: ILoginData) => ({
    email,
    password,
    role_id: 0,
  }),
  forgotPassword: ({ email }: IForgotPassword) => ({
    email,
  }),
  updateProfile: ({ usersData }: IUpdateProfile) => ({
    first_name: usersData.firstname,
    last_name: usersData.lastName,
  }),
  verifyOTP: ({ email, code }: IVerifyOTP) => ({
    email,
    code,
  }),
  resetPassword: ({ email, newPassword, code }: IResetPassword) => ({
    email,
    newPassword,
    code,
  }),
  changePassword: ({ oldPassword, newPassword, confirmPassword }: IChangePassword) => ({
    current_password: oldPassword,
    new_password: newPassword,
    new_password_confirmation: confirmPassword,
  }),
  changePasswordNew: ({
    oldPassword,
    newPassword,
  }: {
    oldPassword: string;
    newPassword: string;
  }) => ({
    oldPassword,
    newPassword,
  }),
};

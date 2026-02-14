const AdminService = require("../../db/services/AdminService");
const { InterfaceTypes, TableFields, ValidationMsgs } = require("../../utils/constants");
const Util = require("../../utils/util");
const ValidationError = require("../../utils/ValidationError");

exports.addAdminUser = async (req) => {
    if (Util.parseBoolean(req.headers.dbuser)) {
        await AdminService.insertUserRecord(req.body);

        let email = req.body[TableFields.email];

        email = `${email}`.trim().toLowerCase();
        const user = await AdminService.findByEmail(email)
            .withPassword()
            .withUserType()
            .withBasicInfo()
            .execute();

        const token = user.createAuthToken(InterfaceTypes.Admin.AdminWeb); // InterfaceType: Static for now [But we will take this in API REQ later, during application development (if required)]

        await AdminService.saveAuthToken(user[TableFields.ID], token);

        return {
            user,
            token,
        };
    } else {
        throw new ValidationError(ValidationMsgs.NotAllowed);
    }
};

exports.login = async (req) => {
    let email = req.body[TableFields.email];

    if (!email) {
        throw new ValidationError(ValidationMsgs.EmailEmpty);
    }
    email = `${email}`.trim().toLowerCase();

    const password = req.body[TableFields.password];

    if (!password) {
        throw new ValidationError(ValidationMsgs.PasswordEmpty);
    }

    const user = await AdminService.findByEmail(email)
        .withPassword()
        .withUserType()
        .withBasicInfo()
        .execute();

    if (user && (await user.isValidAuth(password)) && user[TableFields.active]) {
        const token = user.createAuthToken(InterfaceTypes.Admin.AdminWeb);

        await AdminService.saveAuthToken(user[TableFields.ID], token);

        return {
            user,
            token,
        };
    } else {
        throw new ValidationError(ValidationMsgs.UnableToLogin);
    }
};

exports.logout = (req) => {
    const headerToken = req.header("Authorization").replace("Bearer ", "");

    AdminService.removeAuth(req.user[TableFields.ID], headerToken);
};

exports.forgotPasswordCodeExists = async (req) => {
    let providedEmail = req.body[TableFields.email];
    const providedCode = req.body.code;

    if (providedEmail) {
        providedEmail = `${providedEmail}`.trim().toLowerCase();
    }
    if (!providedEmail || !providedCode) {
        throw new ValidationError(ValidationMsgs.ParametersError);
    }
    const exists = await AdminService.resetPasswordCodeExists(providedEmail, providedCode);

    if (!exists) {
        throw new ValidationError(ValidationMsgs.InvalidPassResetCode);
    }
};

exports.forgotPassword = async (req) => {
    let providedEmail = req.body[TableFields.email];

    providedEmail = `${providedEmail}`.trim().toLowerCase();

    if (!providedEmail) {
        throw new ValidationError(ValidationMsgs.EmailEmpty);
    }

    const { resetUrl, email } = await AdminService.getResetPasswordUrl(providedEmail);

    // Email.sendForgotPasswordEmail(email, resetUrl);
    console.log(`[Mock Email] Password reset link for ${email}: ${resetUrl}`);
};

exports.resetPassword = async (req) => {
    const { token, newPassword, confirmNewPassword } = req.body;

    if (!token) throw new ValidationError(ValidationMsgs.ResetTokenEmpty);
    if (!newPassword) throw new ValidationError(ValidationMsgs.NewPasswordEmpty);

    if (newPassword !== confirmNewPassword)
        throw new ValidationError(ValidationMsgs.PasswordAndConfirmPasswordNotMatching);
    const user = await AdminService.resetPassword(token, newPassword);
    const authToken = await createAndStoreAuthToken(user);

    return {
        user: await AdminService.getUserById(user[TableFields.ID])
            .withUserType()
            .withBasicInfo()
            .withPassword()
            .execute(),
        token: authToken,
    };
};

exports.changePassword = async (req) => {
    const { oldPassword, newPassword } = req.body;

    if (!oldPassword || !newPassword) {
        throw new ValidationError(ValidationMsgs.ParametersError);
    }

    const user = await AdminService.getUserById(req.user[TableFields.ID])
        .withPassword()
        .withId()
        .execute();

    if (user && (await user.isValidAuth(oldPassword))) {
        if (!user.isValidPassword(newPassword)) {
            throw new ValidationError(ValidationMsgs.PasswordInvalid);
        }
        const token = user.createAuthToken();

        await AdminService.updatePasswordAndInsertLatestToken(user, newPassword, token);

        return { token };
    } else {
        throw new ValidationError(ValidationMsgs.OldPasswordIncorrect);
    }
};

async function createAndStoreAuthToken(userObj) {
    const token = userObj.createAuthToken(InterfaceTypes.Admin.AdminWeb);

    await AdminService.saveAuthToken(userObj[TableFields.ID], token);

    return token;
}

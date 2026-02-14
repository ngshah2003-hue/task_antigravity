const {
    TableFields,
    ValidationMsgs,
    UserTypes,
    BaseUrl,
} = require("../../utils/constants");
const Util = require("../../utils/util");
const ValidationError = require("../../utils/ValidationError");
const Admin = require("../models/admin");
const ContactUs = require("../models/contactUs");
const crypto = require("crypto");

class AdminService {
    static findByEmail = (email) =>
        new ProjectionBuilder(async function () {
            return await Admin.findOne({ email }, this);
        });

    static getEmail = () =>
        new ProjectionBuilder(async function () {
            return await Admin.find({}, this);
        });

    static saveAuthToken = async (userId, token) => {
        await Admin.updateOne(
            { [TableFields.ID]: userId },
            { $push: { [TableFields.tokens]: { [TableFields.token]: token } } },
        );
    };

    static getUserById = (userId) =>
        new ProjectionBuilder(async function () {
            return await Admin.findOne({ [TableFields.ID]: userId }, this);
        });

    static existsWithEmail = async (email, exceptionId) =>
        await Admin.exists({
            [TableFields.email]: email,
            ...(exceptionId ? { [TableFields.ID]: { $ne: exceptionId } } : {}),
        });

    static insertUserRecord = async (reqBody) => {
        let email = reqBody[TableFields.email];

        email = `${email}`.trim().toLocaleLowerCase();
        const password = reqBody[TableFields.password];

        if (!email) {
            throw new ValidationError(ValidationMsgs.EmailEmpty);
        }
        if (!password) {
            throw new ValidationError(ValidationMsgs.PasswordEmpty);
        }
        if (email === password) {
            throw new ValidationError(ValidationMsgs.PasswordInvalid);
        }

        if (await AdminService.existsWithEmail(email)) {
            throw new ValidationError(ValidationMsgs.DuplicateEmail);
        }

        const user = new Admin(reqBody);

        user[TableFields.approved] = true;
        user[TableFields.userType] = UserTypes.Admin;
        if (!user.isValidPassword(password)) {
            throw new ValidationError(ValidationMsgs.PasswordInvalid);
        }
        try {
            await user.save();

            return user;
        } catch (error) {
            if (error.code === 11000) {
                // Mongoose duplicate email error
                throw new ValidationError(ValidationMsgs.DuplicateEmail);
            }
            throw error;
        }
    };

    static getUserByEmail = (email) =>
        new ProjectionBuilder(async function () {
            return await Admin.findOne({ [TableFields.email]: email }, this);
        });

    static getUserByIdAndToken = (userId, token, lean = false) =>
        new ProjectionBuilder(async function () {
            return await Admin.findOne(
                {
                    [TableFields.ID]: userId,
                    [`${TableFields.tokens}.${TableFields.token}`]: token,
                },
                this,
            ).lean(lean);
        });

    static removeAuth = async (adminId, authToken) => {
        await Admin.updateOne(
            { [TableFields.ID]: adminId },
            { $pull: { [TableFields.tokens]: { [TableFields.token]: authToken } } },
        );
    };

    static generateResetToken = () => {
        return crypto.randomBytes(20).toString("hex");
    };

    static getResetPasswordUrl = async (email) => {
        let user = await AdminService.findByEmail(email)
        .withId()
        .withBasicInfo()
        .withPasswordResetToken()
        .execute();
        if (!user) throw new ValidationError(ValidationMsgs.AccountNotRegistered);
        if (!user[TableFields.active])
            throw new ValidationError(ValidationMsgs.UnableToForgotPassword);

        const resetToken = AdminService.generateResetToken();
        user[TableFields.passwordResetToken] = resetToken;
        user[TableFields.passwordResetExpires] = Date.now() + 3600000; // Token expires in 1 hour , can be chnaged later
        await user.save();
        // const Url = Util.parseBoolean(process.env.isProd)
        //     ? BaseUrl.frontEndStaging
        //     : BaseUrl.frontEndDev;
        const Url = BaseUrl.frontEndStaging;
        const resetUrl = `${Url}?token=${resetToken}`;

        return {
            resetUrl,
            email: user[TableFields.email],
            // name: user[TableFields.name_],
        };
    };

    static generateOTPCode = () => Util.generateRandomPassword(6);

    static getResetPasswordToken = async (email) => {
        const user = await AdminService.findByEmail(email)
        .withId()
        .withBasicInfo()
        .withPasswordResetToken()
        .execute();

        if (!user) {
            throw new ValidationError(ValidationMsgs.AccountNotRegistered);
        }
        if (!user[TableFields.active]) {
            throw new ValidationError(ValidationMsgs.UnableToForgotPassword);
        }

        let code;

        if (!user[TableFields.passwordResetToken]) {
            // code = AdminService.generateOTPCode();
            code = "123456";
            user[TableFields.passwordResetToken] = code;
            await user.save();
        } else {
            code = user[TableFields.passwordResetToken];
        }

        return {
            code,
            email: user[TableFields.email],
        };
    };

    static resetPasswordCodeExists = async (providedEmail, otp) => {
        if (!otp) {
            return false;
        }
        if (providedEmail) {
            return (await Admin.exists({
                [TableFields.email]: providedEmail,
                [TableFields.passwordResetToken]: otp,
            }))
                ? true
                : false;
        } else {
            return (await Admin.exists({ [TableFields.passwordResetToken]: otp })) ? true : false;
        }
    };

    static resetPassword = async (token, newPassword) => {
        let user = await Admin.findOne({
            [TableFields.passwordResetToken]: token,
            [TableFields.passwordResetExpires]: { $gt: Date.now() },
        });

        if (!user) throw new ValidationError(ValidationMsgs.InvalidOrExpiredResetToken);

        if (!user[TableFields.active])
            throw new ValidationError(ValidationMsgs.UnableToResetPassword);

        if (!user.isValidPassword(newPassword))
            throw new ValidationError(ValidationMsgs.PasswordInvalid);

        user[TableFields.password] = newPassword;
        user[TableFields.passwordResetToken] = undefined;
        user[TableFields.passwordResetExpires] = undefined;
        user[TableFields.tokens] = [];
        return await user.save();
    };

    static updatePasswordAndInsertLatestToken = async (userObj, newPassword, token) => {
        userObj[TableFields.tokens] = [{ [TableFields.token]: token }];
        userObj[TableFields.password] = newPassword; // It will be hashed by Schema methods (pre hook 'save')
        await userObj.save();
    };

    static getTotalContactInquiery = async () => {
        const result = await ContactUs.aggregate([
            {
                $group: {
                    _id: "$inquiryStatus",
                    count: { $sum: 1 },
                },
            },
        ]);

        const statusMap = {
            1: "New",
            2: "Inprogress",
            3: "Closed",
        };

        const counts = {
            total: 0,
            New: 0,
            Inprogress: 0,
            Closed: 0,
        };

        for (const row of result) {
            const statusKey = statusMap[row._id];
            const count = row.count || 0;

            counts.total += count;
            if (statusKey) {
                counts[statusKey] = count;
            }
        }

        return counts;
    };
}

class ProjectionBuilder {
    constructor(executor) {
        this.executor = executor;
        this.projection = {};
    }

    withId() {
        this.projection[TableFields.ID] = 1;
        return this;
    }

    withBasicInfo() {
        this.projection[TableFields.email] = 1;
        this.projection[TableFields.active] = 1;
        this.projection[TableFields.userType] = 1;
        return this;
    }

    withPasswordResetToken() {
        this.projection[TableFields.passwordResetToken] = 1;
        return this;
    }

    async execute() {
        return await this.executor.call(this.projection);
    }
}

module.exports = AdminService;

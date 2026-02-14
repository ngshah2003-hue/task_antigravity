const UserTypes = (function () {
    function UserTypes() {}
    UserTypes.Admin = 1;
    // UserTypes.Customer = 2; // Removed
    // UserTypes.Driver = 3; // Removed

    return UserTypes;
})();

const CmsTypes = (function () {
    function CmsTypes() {}
    CmsTypes.Aboutus = 1;
    CmsTypes.PrivacyPolicy = 2;
    CmsTypes.TermsConditions = 3;

    return CmsTypes;
})();

const ValidationMsgs = (function () {
    function ValidationMsgs() {}
    ValidationMsgs.InvalidAuthToken = "The authentication token is invalid.";
    ValidationMsgs.UnauthorizedAccess = "Unauthorized Access.";
    ValidationMsgs.RecordAlreadyExists = "Record Exists";
    ValidationMsgs.UserNotFound = "User Not Found";
    ValidationMsgs.ParametersError = "Invalid parameters.";
    ValidationMsgs.FirstNameEmpty = "First name empty.";
    ValidationMsgs.LastNameEmpty = "Last name empty.";
    ValidationMsgs.ResetTokenEmpty = "Reset Token Empty";
    ValidationMsgs.PasswordAndConfirmPasswordNotMatching =
        "Password And Confirm Password Not Matching";
    ValidationMsgs.InvalidOrExpiredResetToken = "Invalid Or Expired Reset Token";
    ValidationMsgs.UnableToResetPassword = "Unable To Reset Password";
    ValidationMsgs.RecordNotFound = "No matching record was found.";
    ValidationMsgs.PasswordEmpty = "Password cannot be blanked.";
    ValidationMsgs.EmailInvalid = "Provided email address is invalid. ";
    ValidationMsgs.PasswordInvalid = "Password is invalid.";
    ValidationMsgs.AuthFail = "Authentication failed. Please log in. ";
    ValidationMsgs.UnableToLogin = "Incorrect email and/or password.";
    ValidationMsgs.NameEmpty = "First name is required!";
    ValidationMsgs.EmailEmpty = "Email is required!";
    ValidationMsgs.NewPasswordEmpty = "Please enter a new password ";
    ValidationMsgs.PassResetCodeEmpty = "Password reset code is required ";
    ValidationMsgs.InvalidPassResetCode = "The password reset code is invalid. ";
    ValidationMsgs.EmailAlreadyExists = "Email Already Exists";
    ValidationMsgs.OldPasswordIncorrect = "The old password you entered is incorrect.";
    ValidationMsgs.InvalidMongoId =
        "The provided ID is invalid or malformed. Please ensure it is a valid ObjectId.";

    return ValidationMsgs;
})();

const ResponseMessages = (function () {
    function ResponseMessages() {}
    ResponseMessages.Ok = "Ok";
    ResponseMessages.NotFound = "Data not found!";
    ResponseMessages.signInSuccess = "Sign In successfully!";
    ResponseMessages.signOutSuccess = "Sign Out successfully!";

    return ResponseMessages;
})();

const GeneralMessages = (function () {
    function GeneralMessages() {}
    GeneralMessages.forgotPasswordEmailSubject = "Reset your password";
    GeneralMessages.emailVerfication = "Email Verification";

    return GeneralMessages;
})();

const TableNames = (function () {
    function TableNames() {}
    TableNames.Admin = "admins";
    TableNames.Cms = "cms";
    TableNames.ContactUs = "contactUs";
    // TableNames.DefaultConfiguration = "default-configurations"; // Removed
    return TableNames;
})();

const ContactUsInquiryStatus = (function () {
    function ContactUsInquiryStatus() {}
    ContactUsInquiryStatus.New = 1;
    ContactUsInquiryStatus.Inprogress = 2;
    ContactUsInquiryStatus.Closed = 3;

    return ContactUsInquiryStatus;
})();

const ResponseStatus = (function () {
    function ResponseStatus() {}
    ResponseStatus.Failed = 0;
    ResponseStatus.Success = 200;
    ResponseStatus.BadRequest = 400;
    ResponseStatus.Unauthorized = 401;
    ResponseStatus.NotFound = 404;
    ResponseStatus.InternalServerError = 500;
    ResponseStatus.ServiceUnavailable = 503;

    return ResponseStatus;
})();

const ApiResponseCode = (function () {
    function ApiResponseCode() {}
    ApiResponseCode.ClientOrServerError = 400;
    ApiResponseCode.ResponseSuccess = 200;
    ApiResponseCode.AuthError = 401;
    ApiResponseCode.UnderMaintenance = 503; // Service Unavailable

    return ApiResponseCode;
})();

const ResponseFields = (function () {
    function ResponseFields() {}
    ResponseFields.status = "status";
    ResponseFields.message = "message";
    ResponseFields.result = "result";

    return ResponseFields;
})();

const TableFields = (function () {
    function TableFields() {}
    TableFields.ID = "_id";
    TableFields.value = "value";
    TableFields.inquiryStatus = "inquiryStatus";
    TableFields.user = "user";
    
    TableFields.senderFirstName = "senderFirstName";
    TableFields.senderLastName = "senderLastName";
    
    TableFields.passwordResetExpires = "passwordResetExpires";
    
    TableFields.email = "email";
    TableFields.password = "password";
    TableFields.tokens = "tokens";
    TableFields.active = "active";
    TableFields.deleted = "deleted";
    TableFields._deletedAt = "_deletedAt";
    TableFields.authType = "authType";
    TableFields.reference = "reference";
    TableFields.addedBy = "addedBy";
    
    TableFields.type = "type"; // CMS type
    TableFields.content = "content";
    
    TableFields.firstName = "firstName";
    TableFields.lastName = "lastName";
    
    TableFields.token = "token";
    TableFields._createdAt = "_createdAt";
    TableFields._updatedAt = "_updatedAt";
    TableFields.passwordResetToken = "passwordResetToken";
    
    TableFields.notes = "notes";
    TableFields.userType = "userType";
    TableFields.name_ = "name";

    return TableFields;
})();

const AuthTypes = (function () {
    function types() {}
    types.Admin = 1;
    return types;
})();


module.exports = {
    ValidationMsgs,
    TableNames,
    TableFields,
    ResponseStatus,
    ResponseFields,
    ResponseMessages,
    UserTypes,
    CmsTypes,
    ContactUsInquiryStatus,
    ApiResponseCode,
    GeneralMessages,
    AuthTypes,
};

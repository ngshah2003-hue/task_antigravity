const API = require("../utils/apiBuilder");
const AuthController = require("../controllers/admin/AuthController");
const DefaultController = require("../controllers/admin/DefaultController");
const ContactUsController = require("../controllers/admin/ContactUsController");
const { TableFields } = require("../utils/constants");
const DashboardController = require("../controllers/admin/DashboardController");
const router = API.configRoute("/admin")
/**
 * -------------------------------------
 * Auth Routes
 * -------------------------------------
 */
.addPath("/signup")
.asPOST(AuthController.addAdminUser)
.build()

.addPath("/login")
.asPOST(AuthController.login)
.build()

.addPath("/logout")
.asPOST(AuthController.logout)
.useAdminAuth()
.build()

.addPath("/password/forgot")
.asPOST(AuthController.forgotPassword)
.build()

.addPath("/verify/otp")
.asPOST(AuthController.forgotPasswordCodeExists)
.build()

.addPath("/password/reset")
.asPOST(AuthController.resetPassword)
.build()

.addPath("/password/change")
.asUPDATE(AuthController.changePassword)
.useAdminAuth()
.build()

/**
 * -------------------------------------
 * CMS
 * -------------------------------------
 */
.addPath("/privacy-policy")
.asPOST(DefaultController.editPrivacyPolicy)
.useAdminAuth()
.build()

.addPath("/terms-conditions")
.asPOST(DefaultController.editTermsAndConditions)
.useAdminAuth()
.build()

.addPath("/about-us")
.asPOST(DefaultController.editAboutUs)
.useAdminAuth()
.build()

.addPath("/privacy-policy")
.asGET(DefaultController.getPrivacyPolicy)
.useAdminAuth()
.build()

.addPath("/terms-conditions")
.asGET(DefaultController.getTermsAndConditions)
.useAdminAuth()
.build()

.addPath("/about-us")
.asGET(DefaultController.getAboutUs)
.useAdminAuth()
.build()

.addPath("/contact-us")
.asGET(DefaultController.getContactUs)
.useAdminAuth()
.build()

/**
 * -------------------------------------
 * Contact Us Management Routes
 * -------------------------------------
 */
.addPath(`/contact-us/add-note/:${TableFields.ID}`)
.asPOST(ContactUsController.addNote)
.useAdminAuth()
.build()

.addPath(`/contact-us/update-status/:${TableFields.ID}`)
.asUPDATE(ContactUsController.updateInquiryStatus)
.useAdminAuth()
.build()

.addPath(`/contact-us/:${TableFields.ID}`)
.asGET(ContactUsController.getInquiryDetails)
.useAdminAuth()
.build()

/**
 * -------------------------------------
 * Dashboard Routes
 * -------------------------------------
 */

.addPath("/dashboard")
.asGET(DashboardController.adminDashboard)
.useAdminAuth()
.build()

.getRouter();

module.exports = router;

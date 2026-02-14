const API = require("../utils/apiBuilder");
const DefaultController = require("../controllers/admin/DefaultController");
const { TableFields } = require("../utils/constants");

const router = API.configRoute("/default")
/**
 * -------------------------------------
 * CMS
 * -------------------------------------
 */
.addPath("/privacy-policy")
.asGET(DefaultController.getPrivacyPolicy)
.build()

.addPath("/privacy-policy-app")
.asGET(DefaultController.getPrivacyPolicyApp)
.build()

.addPath("/about-us")
.asGET(DefaultController.getAboutUs)
.build()

.addPath("/about-us-app")
.asGET(DefaultController.getAboutUsApp)
.build()

.addPath("/terms-conditions")
.asGET(DefaultController.getTermsAndConditions)
.build()

.addPath("/terms-conditions-app")
.asGET(DefaultController.getTermsAndConditionsApp)
.build()

.getRouter();

module.exports = router;

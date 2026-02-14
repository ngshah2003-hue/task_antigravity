const { CmsTypes, TableFields } = require("../../utils/constants");
const CmsService = require("../../db/services/CmsService");
const ContactUsService = require("../../db/services/ContactUsService");

exports.getPrivacyPolicy = async function () {
    const pageContent = await CmsService.findByType(CmsTypes.PrivacyPolicy).withContent().execute();

    if (pageContent) {
        return pageContent[TableFields.content];
    }
};

exports.getPrivacyPolicyApp = async function () {
    const pageContent = await CmsService.findByType(CmsTypes.PrivacyPolicy).withContent().execute();

    if (pageContent) {
        return { data: pageContent[TableFields.content] };
    }
};

exports.getAboutUs = async function () {
    const pageContent = await CmsService.findByType(CmsTypes.Aboutus).withContent().execute();
    if (pageContent) {
        return pageContent[TableFields.content];
    }
};

exports.getAboutUsApp = async function () {
    const pageContent = await CmsService.findByType(CmsTypes.Aboutus).withContent().execute();
    if (pageContent) {
        return { data: pageContent[TableFields.content] };
    }
};

exports.getTermsAndConditions = async function () {
    const pageContent = await CmsService.findByType(CmsTypes.TermsConditions)
        .withContent()
        .execute();
    if (pageContent) {
        return pageContent[TableFields.content];
    }
};

exports.getTermsAndConditionsApp = async function () {
    const pageContent = await CmsService.findByType(CmsTypes.TermsConditions)
        .withContent()
        .execute();
    if (pageContent) {
        return { data: pageContent[TableFields.content] };
    }
};

exports.getContactUs = async function (req) {
    const record = await ContactUsService.listAllContactUsRecord({ ...req.query })
        .withBasicInfo()
        .withTimeStamps()
        .execute();

    return record;
};

exports.editAboutUs = async function (req) {
    try {
        await CmsService.insertRecord(CmsTypes.Aboutus, req.body.content);
    } catch (error) {
        throw new error();
    }
};

exports.editPrivacyPolicy = async function (req) {
    try {
        await CmsService.insertRecord(CmsTypes.PrivacyPolicy, req.body.content);
    } catch (error) {
        throw new error();
    }
};

exports.editContactUs = async function (req) {
    const user = req.user;
    try {
        const record = await ContactUsService.insertRecord(user, req.body.content);
        return record;
    } catch (error) {
        throw new error();
    }
};

exports.editTermsAndConditions = async function (req) {
    try {
        await CmsService.insertRecord(CmsTypes.TermsConditions, req.body.content);
    } catch (error) {
        throw new error();
    }
};

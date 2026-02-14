const { MongoUtil } = require("../../db/mongoose");
const ContactUsService = require("../../db/services/ContactUsService");
const { ValidationMsgs, TableFields, ContactUsInquiryStatus } = require("../../utils/constants");
const ValidationError = require("../../utils/ValidationError");

exports.addNote = async (req) => {
    const inquiryId = req.params[TableFields.ID];
    const { note } = req.body;

    if (!inquiryId) {
        throw new ValidationError(ValidationMsgs.ParametersError);
    }

    if (!note || note.trim() === "") {
        throw new ValidationError(ValidationMsgs.NoteEmpty);
    }

    const inquiry = await ContactUsService.getInquiryById(inquiryId)
    .withBasicInfo()
    .withContent()
    .withNotes()
    .withTimeStamps()
    .execute();
    if (!inquiry) {
        throw new ValidationError(ValidationMsgs.RecordNotFound);
    }

    const noteData = {
        [TableFields.ID]: MongoUtil.newObjectId(),
        [TableFields.note]: note.trim(),
        [TableFields._createdAt]: new Date(),
    };

    const updatedInquiry = await ContactUsService.addNoteToInquiry(inquiryId, noteData);
    return updatedInquiry;
};

exports.updateInquiryStatus = async (req) => {
    const inquiryId = req.params[TableFields.ID];
    const { status } = req.body;

    if (!inquiryId) {
        throw new ValidationError(ValidationMsgs.ParametersError);
    }

    if (status === undefined || status === null) {
        throw new ValidationError(ValidationMsgs.IquiryStatusRequired);
    }

    const validStatuses = Object.values(ContactUsInquiryStatus);
    if (!validStatuses.includes(parseInt(status))) {
        throw new ValidationError(ValidationMsgs.InvalidStatusValue);
    }

    const inquiry = await ContactUsService.getInquiryById(inquiryId)
    .withBasicInfo()
    .withContent()
    .withNotes()
    .withTimeStamps()
    .execute();
    if (!inquiry) {
        throw new ValidationError(ValidationMsgs.RecordNotFound);
    }

    const updatedInquiry = await ContactUsService.updateInquiryStatus(inquiryId, parseInt(status));
    return updatedInquiry;
};

exports.getInquiryDetails = async (req) => {
    const inquiryId = req.params[TableFields.ID];

    if (!inquiryId) {
        throw new ValidationError(ValidationMsgs.ParametersError);
    }

    const inquiry = await ContactUsService.getInquiryById(inquiryId)
    .withBasicInfo()
    .withContent()
    .withNotes()
    .withTimeStamps()
    .execute();

    if (!inquiry) {
        throw new ValidationError(ValidationMsgs.RecordNotFound);
    }

    return inquiry;
};


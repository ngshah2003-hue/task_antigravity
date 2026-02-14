const mongoose = require("mongoose");
const {
    TableFields,
    ValidationMsgs,
    TableNames,
    UserTypes,
    ContactUsInquiryStatus,
} = require("../../utils/constants");
const ValidationError = require("../../utils/ValidationError");
const validator = require("validator");

const contactUsSchema = new mongoose.Schema(
    {
        [TableFields.user]: {
            [TableFields.reference]: {
                type: mongoose.Schema.Types.ObjectId,
            },
            [TableFields.firstName]: {
                type: String,
                trim: true,
            },
            [TableFields.lastName]: {
                type: String,
                trim: true,
            },
            [TableFields.email]: {
                type: String,
                lowercase: true,
                required: [true, ValidationMsgs.EmailEmpty],
                trim: true,
                validate(value) {
                    if (!validator.isEmail(value)) {
                        throw new ValidationError(ValidationMsgs.EmailInvalid);
                    }
                },
            },
            [TableFields.userType]: {
                type: Number,
                enum: Object.values(UserTypes),
            },
        },
        [TableFields.inquiryStatus]: {
            type: Number,
            enum: Object.values(ContactUsInquiryStatus),
            default: ContactUsInquiryStatus.New,
        },
        [TableFields.notes]: [
            {
                [TableFields.ID]: {
                    type: mongoose.Schema.Types.ObjectId,
                },
                [TableFields.note]: {
                    type: String,
                },
                [TableFields._createdAt]: {
                    type: Date,
                },
            },
        ],
        [TableFields.content]: {
            type: String,
        },
        [TableFields._createdAt]: {
            type: Date,
            default: Date.now,
        },
        [TableFields._updatedAt]: {
            type: Date,
            default: Date.now,
        },
    },
    {
        timestamps: false,
        toJSON: {
            transform: function (doc, ret) {
                delete ret.__v;
            },
        },
    },
);

const ContactUs = new mongoose.model(TableNames.ContactUs, contactUsSchema);
module.exports = ContactUs;

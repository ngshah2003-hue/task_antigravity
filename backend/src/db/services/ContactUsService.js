const { TableFields, ValidationMsgs } = require("../../utils/constants");
const Util = require("../../utils/util");
const ContactUs = require("../models/contactUs");
const { MongoUtil } = require("../mongoose");

class ContactUsService {
    static listAllContactUsRecord = (filter = {}) => {
        return new ProjectionBuilder(async function () {
            let limit = filter.limit || 0;
            let skip = filter.skip || 0;
            let sortKey = filter.sortKey || TableFields._createdAt;
            let sortOrder = filter.sortOrder || -1;
            let needCount = Util.parseBoolean(filter.needCount);
            let searchQuery = {};

            let searchTerm = filter.searchTerm;
            if (searchTerm) {
                searchQuery.$or = [
                    {
                        [TableFields.user + "." + TableFields.firstName]: {
                            $regex: Util.wrapWithRegexQry(searchTerm),
                            $options: "i",
                        },
                    },
                    {
                        [TableFields.user + "." + TableFields.lastName]: {
                            $regex: Util.wrapWithRegexQry(searchTerm),
                            $options: "i",
                        },
                    },
                     {
                        [TableFields.user + "." + TableFields.email]: {
                            $regex: Util.wrapWithRegexQry(searchTerm),
                            $options: "i",
                        },
                    },
                ];
            }

            if (filter.status) {
                searchQuery = {
                    ...searchQuery,
                    [TableFields.inquiryStatus]: filter.status,
                };
            }

            if (filter.type) {
                searchQuery = {
                    ...searchQuery,
                    [TableFields.user + "." + TableFields.userType]: Number.parseInt(filter.type),
                };
            }

            if (filter.startDate) {
                const startDate = new Date(filter.startDate);
                startDate.setHours(0, 0, 0, 0);
                searchQuery[TableFields._createdAt] = {
                    ...searchQuery[TableFields._createdAt],
                    $gte: startDate,
                };
            }

            if (filter.endDate) {
                const endDate = new Date(filter.endDate);
                endDate.setHours(23, 59, 59, 999);
                searchQuery[TableFields._createdAt] = {
                    ...searchQuery[TableFields._createdAt],
                    $lte: endDate,
                };
            }

            return await Promise.all([
                needCount ? ContactUs.countDocuments(searchQuery) : undefined,
                ContactUs.find(searchQuery, this)
                    .limit(parseInt(limit))
                    .skip(parseInt(skip))
                    .sort({ [sortKey]: parseInt(sortOrder) }),
            ]).then(([total, records]) => ({ total, records }));
        });
    };

    static insertRecord = async (userData, content) => {
        const contentData = {
            [TableFields.user]: {
                [TableFields.reference]: userData[TableFields.ID],
                [TableFields.firstName]: userData[TableFields.firstName],
                [TableFields.lastName]: userData[TableFields.lastName],
                [TableFields.email]: userData[TableFields.email],
                [TableFields.userType]: userData[TableFields.userType],
            },
            [TableFields.content]: content,
            [TableFields.notes]: [],
        };
        const record = new ContactUs(contentData);

        await record.save();
        return record;
    };

    static getInquiryById = (inquiryId) => {
        return new ProjectionBuilder(async function () {
            return await ContactUs.findById(inquiryId, this);
        });
    };

    static addNoteToInquiry = async (inquiryId, noteData) => {
        const updatedInquiry = await ContactUs.findByIdAndUpdate(
            inquiryId,
            {
                $push: { [TableFields.notes]: noteData },
                [TableFields._updatedAt]: new Date(),
            },
            { new: true },
        );
        return updatedInquiry;
    };

    static updateInquiryStatus = async (inquiryId, status) => {
        const updatedInquiry = await ContactUs.findByIdAndUpdate(
            inquiryId,
            {
                [TableFields.inquiryStatus]: status,
                [TableFields._updatedAt]: new Date(),
            },
            { new: true },
        );
        return updatedInquiry;
    };

    static deleteAllContactUs = async () => {
        await ContactUs.deleteMany({});
    };


}

const ProjectionBuilder = class {
    constructor(methodToExecute) {
        const projection = {};
        this.withBasicInfo = () => {
            projection[TableFields.ID] = 1;
            projection[TableFields.user] = 1;
            // projection[TableFields.user + "." + TableFields.lastName] = 1;
            // projection[TableFields.user + "." + TableFields.email] = 1;
            projection[TableFields.content] = 1;
            projection[TableFields.inquiryStatus] = 1;
            return this;
        };
        this.withName = () => {
            projection[TableFields.user + "." + TableFields.name_] = 1;
            return this;
        };
        this.withEmail = () => {
            projection[TableFields.user + "." + TableFields.email] = 1;
            return this;
        };
        this.withContent = () => {
            projection[TableFields.content] = 1;
            return this;
        };
        this.withNotes = () => {
            projection[TableFields.notes] = 1;
            return this;
        };
        this.withTimeStamps = () => {
            projection[TableFields._createdAt] = 1;
            projection[TableFields._updatedAt] = 1;
            return this;
        };
        this.execute = async () => {
            return await methodToExecute.call(projection);
        };
    }
};

module.exports = ContactUsService;

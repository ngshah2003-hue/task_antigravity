const AdminService = require("../../db/services/AdminService");

exports.adminDashboard = async (req) => {
    // Basic dashboard counters placeholder
    let totalContactInquries = await AdminService.getTotalContactInquiery();
    
    let counters = {
        totalContactInquries,
    };
    return counters;
};

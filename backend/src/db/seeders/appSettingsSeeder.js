const { TableFields } = require("../../utils/constants");
const { UserAppSettings } = require("../models/defaultConfiguration");

const seedAppSettings = async () => {
    try {
        const existingConfig = await UserAppSettings.find();
        if (existingConfig && existingConfig.length > 0) {
            return false;
        }

        await UserAppSettings.create({
            [TableFields.androidVersion]: "1.0.0",
            [TableFields.iOSVersion]: "1.0.0",
            [TableFields.androidForceUpdate]: false,
            [TableFields.iOSForceUpdate]: false,
        });

        return true;
    } catch (error) {
        throw new Error("App Settings Seeder Failed: " + error.message);
    }
};

module.exports = seedAppSettings;

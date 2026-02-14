const mongoose = require("mongoose");
const Driver = require("../models/driver");
const { TableFields } = require("../../utils/constants");

/**
 * Migration script to add Connect account fields to existing drivers
 * This script adds the new fields without removing existing bank account data
 * for backward compatibility during the transition period.
 */
async function migrateDriversToConnectAccount() {
    try {
        console.log("Starting migration: Adding Connect account fields to existing drivers...");

        // Update all existing drivers to have the new Connect account fields
        const result = await Driver.updateMany(
            {
                // Only update drivers that don't have these fields yet
                $or: [
                    { [TableFields.connectAccountVerified]: { $exists: false } },
                    {
                        [`${TableFields.earnings}.${TableFields.lastPayoutDate}`]: {
                            $exists: false,
                        },
                    },
                ],
            },
            {
                $set: {
                    [TableFields.connectAccountVerified]: false,
                    [`${TableFields.earnings}.${TableFields.lastPayoutDate}`]: null,
                },
            },
        );

        console.log(`Migration completed successfully. Updated ${result.modifiedCount} drivers.`);

        return {
            success: true,
            modifiedCount: result.modifiedCount,
            message: "Connect account fields added to existing drivers",
        };
    } catch (error) {
        console.error("Migration failed:", error);
        throw new Error(`Migration failed: ${error.message}`);
    }
}

/**
 * Rollback function to remove Connect account fields if needed
 */
async function rollbackConnectAccountMigration() {
    try {
        console.log("Starting rollback: Removing Connect account fields...");

        const result = await Driver.updateMany(
            {},
            {
                $unset: {
                    [TableFields.connectAccountVerified]: "",
                    [TableFields.accountVerificationDate]: "",
                    [`${TableFields.earnings}.${TableFields.lastPayoutDate}`]: "",
                },
            },
        );

        console.log(`Rollback completed successfully. Updated ${result.modifiedCount} drivers.`);

        return {
            success: true,
            modifiedCount: result.modifiedCount,
            message: "Connect account fields removed from drivers",
        };
    } catch (error) {
        console.error("Rollback failed:", error);
        throw new Error(`Rollback failed: ${error.message}`);
    }
}

module.exports = {
    migrateDriversToConnectAccount,
    rollbackConnectAccountMigration,
};

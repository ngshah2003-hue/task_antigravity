/**
 * Validation schemas for Connect account endpoints
 * Defines validation rules for all payout-related operations
 */

const { CommissionTypes } = require("./constants");

const ValidationSchemas = {
    // Driver Connect Account Creation
    createConnectAccount: {
        country: {
            type: "string",
            required: false,
            default: "IE",
            maxLength: 2,
            uppercase: true,
            validate: (value) => {
                const supportedCountries = ["US", "CA", "GB", "IE", "AU", "NZ", "SG", "HK", "JP"];
                return supportedCountries.includes(value);
            },
            validateMessage: "Country must be a supported Stripe Connect country",
        },
    },

    // Onboarding Link Generation
    createOnboardingLink: {
        refreshUrl: {
            type: "string",
            required: true,
            validate: (value) => {
                try {
                    new URL(value);
                    return true;
                } catch {
                    return false;
                }
            },
            validateMessage: "refreshUrl must be a valid URL",
        },
        returnUrl: {
            type: "string",
            required: true,
            validate: (value) => {
                try {
                    new URL(value);
                    return true;
                } catch {
                    return false;
                }
            },
            validateMessage: "returnUrl must be a valid URL",
        },
    },

    // Payout Processing
    processDriverPayout: {
        deliveryId: {
            type: "string",
            required: true,
            minLength: 1,
            maxLength: 100,
        },
        paymentId: {
            type: "string",
            required: true,
            minLength: 1,
            maxLength: 100,
        },
        driverId: {
            type: "string",
            required: true,
            minLength: 1,
            maxLength: 100,
        },
        commissionType: {
            type: "number",
            required: false,
            default: CommissionTypes.Percentage,
            enum: Object.values(CommissionTypes),
        },
        commissionValue: {
            type: "number",
            required: false,
            default: 10,
            min: 0,
            max: 100, // Will be validated differently for fixed vs percentage
        },
        currency: {
            type: "string",
            required: false,
            default: "EUR",
            uppercase: true,
            enum: ["USD", "EUR", "GBP", "CAD", "AUD", "JPY", "SGD", "HKD"],
        },
    },

    // Bulk Payout Processing
    processBulkPayouts: {
        payouts: {
            type: "array",
            required: true,
            validate: (value) => Array.isArray(value) && value.length > 0 && value.length <= 50,
            validateMessage: "Payouts array must contain 1-50 items",
        },
        commissionType: {
            type: "number",
            required: false,
            default: CommissionTypes.Percentage,
            enum: Object.values(CommissionTypes),
        },
        commissionValue: {
            type: "number",
            required: false,
            default: 10,
            min: 0,
            max: 100,
        },
    },

    // Payout Retry
    retryPayout: {
        maxRetries: {
            type: "number",
            required: false,
            default: 3,
            min: 1,
            max: 5,
        },
        retryDelay: {
            type: "number",
            required: false,
            default: 5000,
            min: 1000,
            max: 60000,
        },
    },

    // Earnings Query
    getEarningsBreakdown: {
        startDate: {
            type: "string",
            required: false,
            validate: (value) => {
                if (!value) return true;
                const date = new Date(value);
                return !isNaN(date.getTime());
            },
            validateMessage: "startDate must be a valid date string",
        },
        endDate: {
            type: "string",
            required: false,
            validate: (value) => {
                if (!value) return true;
                const date = new Date(value);
                return !isNaN(date.getTime());
            },
            validateMessage: "endDate must be a valid date string",
        },
    },

    // Payout History Query
    getPayoutHistory: {
        page: {
            type: "number",
            required: false,
            default: 1,
            min: 1,
            max: 1000,
        },
        limit: {
            type: "number",
            required: false,
            default: 10,
            min: 1,
            max: 100,
        },
    },

    // Monitoring Dashboard Query
    getMonitoringDashboard: {
        timeRange: {
            type: "string",
            required: false,
            default: "24h",
            enum: ["1h", "24h", "7d", "30d"],
        },
    },

    // Error Logging
    logPayoutError: {
        errorData: {
            type: "object",
            required: true,
            validate: (value) => {
                return value && typeof value === "object" && value.message;
            },
            validateMessage: "errorData must be an object with a message property",
        },
    },

    // Admin Notification
    sendFailureNotification: {
        errorDetails: {
            type: "object",
            required: true,
            validate: (value) => {
                return value && typeof value === "object";
            },
            validateMessage: "errorDetails must be an object",
        },
    },

    // Commission Settings Update
    updateCommissionSettings: {
        commissionType: {
            type: "number",
            required: true,
            enum: Object.values(CommissionTypes),
        },
        commissionValue: {
            type: "number",
            required: true,
            min: 0,
            validate: (value, data) => {
                if (data.commissionType === CommissionTypes.Percentage) {
                    return value <= 100;
                }
                return true; // No upper limit for fixed commission
            },
            validateMessage: "Commission value must be valid for the specified type",
        },
    },

    // Bulk Retry
    bulkRetryFailedPayouts: {
        payoutIds: {
            type: "array",
            required: true,
            validate: (value) => {
                return (
                    Array.isArray(value) &&
                    value.length > 0 &&
                    value.length <= 20 &&
                    value.every((id) => typeof id === "string" && id.length > 0)
                );
            },
            validateMessage: "payoutIds must be an array of 1-20 valid payout IDs",
        },
        maxRetries: {
            type: "number",
            required: false,
            default: 3,
            min: 1,
            max: 5,
        },
    },

    // Driver Profile Validation for Connect Account
    validateDriverProfile: {
        firstName: {
            type: "string",
            required: true,
            minLength: 1,
            maxLength: 50,
            validate: (value) => /^[a-zA-Z\s\-']+$/.test(value),
            validateMessage:
                "First name can only contain letters, spaces, hyphens, and apostrophes",
        },
        lastName: {
            type: "string",
            required: true,
            minLength: 1,
            maxLength: 50,
            validate: (value) => /^[a-zA-Z\s\-']+$/.test(value),
            validateMessage: "Last name can only contain letters, spaces, hyphens, and apostrophes",
        },
        email: {
            type: "email",
            required: true,
            maxLength: 100,
        },
        phone: {
            type: "phone",
            required: false,
            validate: (value) => {
                if (!value) return true;
                return /^\+?[\d\s\-\(\)]{10,}$/.test(value);
            },
            validateMessage: "Phone number must be at least 10 digits",
        },
    },

    // Webhook Event Validation
    webhookEvent: {
        type: {
            type: "string",
            required: true,
            enum: [
                "account.updated",
                "account.application.deauthorized",
                "capability.updated",
                "transfer.created",
                "transfer.paid",
                "transfer.failed",
                "payout.paid",
                "payout.failed",
            ],
        },
        data: {
            type: "object",
            required: true,
        },
    },
};

// Helper function to get validation schema by endpoint
function getValidationSchema(endpoint) {
    return ValidationSchemas[endpoint] || {};
}

// Helper function to validate query parameters
function validateQueryParams(params, allowedParams) {
    const errors = [];
    const sanitized = {};

    for (const [key, value] of Object.entries(params)) {
        if (!allowedParams.includes(key)) {
            errors.push({
                field: key,
                message: `Unknown query parameter: ${key}`,
                code: "UNKNOWN_PARAMETER",
            });
            continue;
        }

        // Basic sanitization
        if (typeof value === "string") {
            sanitized[key] = value.trim();
        } else {
            sanitized[key] = value;
        }
    }

    return {
        isValid: errors.length === 0,
        errors,
        sanitized,
    };
}

// Helper function to validate pagination parameters
function validatePagination(query) {
    const errors = [];
    const sanitized = {};

    // Page validation
    if (query.page !== undefined) {
        const page = parseInt(query.page);
        if (isNaN(page) || page < 1) {
            errors.push({
                field: "page",
                message: "Page must be a positive integer",
                code: "INVALID_PAGE",
            });
        } else {
            sanitized.page = page;
        }
    } else {
        sanitized.page = 1;
    }

    // Limit validation
    if (query.limit !== undefined) {
        const limit = parseInt(query.limit);
        if (isNaN(limit) || limit < 1 || limit > 100) {
            errors.push({
                field: "limit",
                message: "Limit must be between 1 and 100",
                code: "INVALID_LIMIT",
            });
        } else {
            sanitized.limit = limit;
        }
    } else {
        sanitized.limit = 10;
    }

    return {
        isValid: errors.length === 0,
        errors,
        sanitized,
    };
}

module.exports = {
    ValidationSchemas,
    getValidationSchema,
    validateQueryParams,
    validatePagination,
};

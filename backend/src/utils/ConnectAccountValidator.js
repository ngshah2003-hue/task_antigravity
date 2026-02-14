const ValidationError = require("./ValidationError");

/**
 * Comprehensive validation utilities for Connect account operations
 * Provides validation, error handling, and user-friendly error messages
 */
class ConnectAccountValidator {
    /**
     * Validate Connect account requirements
     * @param {Object} accountData - Account data to validate
     * @returns {Object} Validation result
     */
    static validateConnectAccountRequirements(accountData) {
        const errors = [];
        const warnings = [];

        // Required fields validation
        if (!accountData.email) {
            errors.push({
                field: "email",
                message: "Email address is required for Connect account creation",
                code: "MISSING_EMAIL",
            });
        } else if (!this.isValidEmail(accountData.email)) {
            errors.push({
                field: "email",
                message: "Please provide a valid email address",
                code: "INVALID_EMAIL",
            });
        }

        if (!accountData.country) {
            errors.push({
                field: "country",
                message: "Country is required for Connect account creation",
                code: "MISSING_COUNTRY",
            });
        } else if (!this.isSupportedCountry(accountData.country)) {
            errors.push({
                field: "country",
                message: `Country ${accountData.country} is not supported for Connect accounts`,
                code: "UNSUPPORTED_COUNTRY",
            });
        }

        // Business type validation
        if (accountData.business_type && !this.isValidBusinessType(accountData.business_type)) {
            errors.push({
                field: "business_type",
                message: "Invalid business type. Must be 'individual' or 'company'",
                code: "INVALID_BUSINESS_TYPE",
            });
        }

        // Individual information validation
        if (accountData.individual) {
            const individualErrors = this.validateIndividualInfo(accountData.individual);
            errors.push(...individualErrors);
        }

        // Capabilities validation
        if (accountData.capabilities) {
            const capabilityErrors = this.validateCapabilities(accountData.capabilities);
            errors.push(...capabilityErrors);
        }

        return {
            isValid: errors.length === 0,
            errors,
            warnings,
            summary: this.generateValidationSummary(errors, warnings),
        };
    }

    /**
     * Validate individual information
     * @param {Object} individual - Individual data
     * @returns {Array} Validation errors
     */
    static validateIndividualInfo(individual) {
        const errors = [];

        if (!individual.first_name || individual.first_name.trim().length === 0) {
            errors.push({
                field: "individual.first_name",
                message: "First name is required",
                code: "MISSING_FIRST_NAME",
            });
        }

        if (!individual.last_name || individual.last_name.trim().length === 0) {
            errors.push({
                field: "individual.last_name",
                message: "Last name is required",
                code: "MISSING_LAST_NAME",
            });
        }

        if (individual.email && !this.isValidEmail(individual.email)) {
            errors.push({
                field: "individual.email",
                message: "Please provide a valid email address",
                code: "INVALID_EMAIL",
            });
        }

        if (individual.phone && !this.isValidPhone(individual.phone)) {
            errors.push({
                field: "individual.phone",
                message: "Please provide a valid phone number",
                code: "INVALID_PHONE",
            });
        }

        return errors;
    }

    /**
     * Validate capabilities
     * @param {Object} capabilities - Capabilities object
     * @returns {Array} Validation errors
     */
    static validateCapabilities(capabilities) {
        const errors = [];
        const validCapabilities = ["transfers", "card_payments", "card_issuing"];

        Object.keys(capabilities).forEach((capability) => {
            if (!validCapabilities.includes(capability)) {
                errors.push({
                    field: `capabilities.${capability}`,
                    message: `Invalid capability: ${capability}`,
                    code: "INVALID_CAPABILITY",
                });
            }

            const capabilityValue = capabilities[capability];
            if (typeof capabilityValue === "object" && capabilityValue.requested !== undefined) {
                if (typeof capabilityValue.requested !== "boolean") {
                    errors.push({
                        field: `capabilities.${capability}.requested`,
                        message: "Capability requested value must be boolean",
                        code: "INVALID_CAPABILITY_VALUE",
                    });
                }
            }
        });

        return errors;
    }

    /**
     * Validate insufficient funds scenario
     * @param {number} availableBalance - Available balance
     * @param {number} requestedAmount - Requested payout amount
     * @returns {Object} Validation result
     */
    static validateInsufficientFunds(availableBalance, requestedAmount) {
        const errors = [];
        const warnings = [];

        if (requestedAmount <= 0) {
            errors.push({
                field: "amount",
                message: "Payout amount must be greater than 0",
                code: "INVALID_AMOUNT",
            });
        }

        if (availableBalance < requestedAmount) {
            errors.push({
                field: "amount",
                message: `Insufficient funds. Available: ${availableBalance}, Requested: ${requestedAmount}`,
                code: "INSUFFICIENT_FUNDS",
                details: {
                    available: availableBalance,
                    requested: requestedAmount,
                    shortfall: requestedAmount - availableBalance,
                },
            });
        }

        // Warning for large payouts
        if (requestedAmount > availableBalance * 0.8) {
            warnings.push({
                field: "amount",
                message: "Large payout detected - this will use most of your available balance",
                code: "LARGE_PAYOUT_WARNING",
            });
        }

        return {
            isValid: errors.length === 0,
            errors,
            warnings,
            summary: this.generateValidationSummary(errors, warnings),
        };
    }

    /**
     * Create user-friendly error messages for Stripe errors
     * @param {Error} stripeError - Stripe error object
     * @returns {Object} User-friendly error information
     */
    static createUserFriendlyErrorMessage(stripeError) {
        const errorMappings = {
            // Authentication errors
            StripeAuthenticationError: {
                userMessage: "Authentication failed. Please check your API credentials.",
                severity: "critical",
                canRetry: false,
                recommendedAction: "contact_support",
            },

            // Invalid request errors
            StripeInvalidRequestError: {
                userMessage: "Invalid request. Please check your input and try again.",
                severity: "high",
                canRetry: true,
                recommendedAction: "fix_input",
            },

            // Rate limit errors
            StripeRateLimitError: {
                userMessage: "Too many requests. Please wait a moment and try again.",
                severity: "medium",
                canRetry: true,
                recommendedAction: "retry_later",
            },

            // Connection errors
            StripeConnectionError: {
                userMessage:
                    "Connection error. Please check your internet connection and try again.",
                severity: "medium",
                canRetry: true,
                recommendedAction: "retry",
            },

            // API errors
            StripeAPIError: {
                userMessage: "Service temporarily unavailable. Please try again later.",
                severity: "high",
                canRetry: true,
                recommendedAction: "retry_later",
            },

            // Permission errors
            StripePermissionError: {
                userMessage: "Permission denied. Please contact support for assistance.",
                severity: "high",
                canRetry: false,
                recommendedAction: "contact_support",
            },
        };

        const errorType = stripeError.type || "StripeError";
        const mapping = errorMappings[errorType] || {
            userMessage: "An unexpected error occurred. Please try again or contact support.",
            severity: "medium",
            canRetry: true,
            recommendedAction: "retry_or_contact_support",
        };

        // Enhance with specific error details
        let enhancedMessage = mapping.userMessage;

        if (stripeError.code) {
            const specificMessages = this.getSpecificErrorMessages(stripeError.code);
            if (specificMessages) {
                enhancedMessage = specificMessages.message;
                mapping.recommendedAction = specificMessages.action;
            }
        }

        return {
            ...mapping,
            userMessage: enhancedMessage,
            originalError: stripeError.message,
            errorCode: stripeError.code,
            errorType: stripeError.type,
        };
    }

    /**
     * Get specific error messages for Stripe error codes
     * @param {string} errorCode - Stripe error code
     * @returns {Object|null} Specific error message and action
     */
    static getSpecificErrorMessages(errorCode) {
        const specificMessages = {
            // Account errors
            account_invalid: {
                message: "The Connect account is invalid or not properly set up.",
                action: "complete_account_setup",
            },
            account_not_found: {
                message: "Connect account not found. Please set up your account first.",
                action: "create_account",
            },
            account_requirements_not_met: {
                message:
                    "Account verification is incomplete. Please complete all required information.",
                action: "complete_verification",
            },

            // Transfer errors
            insufficient_funds: {
                message: "Insufficient funds in the platform account for this transfer.",
                action: "contact_support",
            },
            transfer_declined: {
                message: "Transfer was declined by the bank. Please check your account details.",
                action: "update_bank_details",
            },
            invalid_currency: {
                message: "The specified currency is not supported for this account.",
                action: "use_supported_currency",
            },

            // Capability errors
            capability_not_available: {
                message: "This feature is not available for your account type.",
                action: "upgrade_account",
            },
            transfers_not_allowed: {
                message:
                    "Transfers are not enabled for this account. Please complete account verification.",
                action: "complete_verification",
            },

            // Validation errors
            parameter_invalid_empty: {
                message: "Required information is missing. Please provide all required fields.",
                action: "provide_required_fields",
            },
            parameter_invalid_string_blank: {
                message: "One or more fields cannot be blank. Please check your input.",
                action: "fix_blank_fields",
            },
        };

        return specificMessages[errorCode] || null;
    }

    /**
     * Handle Stripe API failures with graceful degradation
     * @param {Error} error - Stripe API error
     * @returns {Object} Degradation strategy
     */
    static handleStripeApiFailure(error) {
        const strategies = {
            StripeRateLimitError: {
                strategy: "exponential_backoff",
                retryAfter: 60000, // 1 minute
                shouldRetry: true,
                maxRetries: 3,
            },
            StripeConnectionError: {
                strategy: "immediate_retry",
                retryAfter: 5000, // 5 seconds
                shouldRetry: true,
                maxRetries: 5,
            },
            StripeAPIError: {
                strategy: "delayed_retry",
                retryAfter: 300000, // 5 minutes
                shouldRetry: true,
                maxRetries: 2,
            },
            StripeAuthenticationError: {
                strategy: "no_retry",
                retryAfter: null,
                shouldRetry: false,
                maxRetries: 0,
            },
        };

        const errorType = error.type || "StripeError";
        return (
            strategies[errorType] || {
                strategy: "manual_intervention",
                retryAfter: null,
                shouldRetry: false,
                maxRetries: 0,
            }
        );
    }

    /**
     * Validate endpoint input data
     * @param {Object} inputData - Input data to validate
     * @param {Object} schema - Validation schema
     * @returns {Object} Validation result with sanitized data
     */
    static validateEndpointInput(inputData, schema) {
        const errors = [];
        const sanitized = {};

        Object.keys(schema).forEach((field) => {
            const fieldSchema = schema[field];
            const value = inputData[field];

            // Check required fields
            if (fieldSchema.required && (value === undefined || value === null || value === "")) {
                errors.push({
                    field,
                    message: fieldSchema.message || `${field} is required`,
                    code: "REQUIRED_FIELD_MISSING",
                });
                return;
            }

            // Skip validation if field is not provided and not required
            if (value === undefined || value === null) {
                if (fieldSchema.default !== undefined) {
                    sanitized[field] = fieldSchema.default;
                }
                return;
            }

            // Type validation
            if (fieldSchema.type && typeof value !== fieldSchema.type) {
                errors.push({
                    field,
                    message: `${field} must be of type ${fieldSchema.type}`,
                    code: "INVALID_TYPE",
                });
                return;
            }

            // String validation
            if (fieldSchema.type === "string") {
                if (fieldSchema.minLength && value.length < fieldSchema.minLength) {
                    errors.push({
                        field,
                        message: `${field} must be at least ${fieldSchema.minLength} characters`,
                        code: "STRING_TOO_SHORT",
                    });
                    return;
                }

                if (fieldSchema.maxLength && value.length > fieldSchema.maxLength) {
                    errors.push({
                        field,
                        message: `${field} must not exceed ${fieldSchema.maxLength} characters`,
                        code: "STRING_TOO_LONG",
                    });
                    return;
                }

                if (fieldSchema.pattern && !fieldSchema.pattern.test(value)) {
                    errors.push({
                        field,
                        message: fieldSchema.patternMessage || `${field} format is invalid`,
                        code: "INVALID_FORMAT",
                    });
                    return;
                }

                sanitized[field] = fieldSchema.trim !== false ? value.trim() : value;
            }

            // Number validation
            if (fieldSchema.type === "number") {
                const numValue = parseFloat(value);

                if (isNaN(numValue)) {
                    errors.push({
                        field,
                        message: `${field} must be a valid number`,
                        code: "INVALID_NUMBER",
                    });
                    return;
                }

                if (fieldSchema.min !== undefined && numValue < fieldSchema.min) {
                    errors.push({
                        field,
                        message: `${field} must be at least ${fieldSchema.min}`,
                        code: "NUMBER_TOO_SMALL",
                    });
                    return;
                }

                if (fieldSchema.max !== undefined && numValue > fieldSchema.max) {
                    errors.push({
                        field,
                        message: `${field} must not exceed ${fieldSchema.max}`,
                        code: "NUMBER_TOO_LARGE",
                    });
                    return;
                }

                sanitized[field] = numValue;
            }

            // Array validation
            if (fieldSchema.type === "array") {
                if (!Array.isArray(value)) {
                    errors.push({
                        field,
                        message: `${field} must be an array`,
                        code: "INVALID_ARRAY",
                    });
                    return;
                }

                if (fieldSchema.minItems && value.length < fieldSchema.minItems) {
                    errors.push({
                        field,
                        message: `${field} must contain at least ${fieldSchema.minItems} items`,
                        code: "ARRAY_TOO_SHORT",
                    });
                    return;
                }

                if (fieldSchema.maxItems && value.length > fieldSchema.maxItems) {
                    errors.push({
                        field,
                        message: `${field} must not contain more than ${fieldSchema.maxItems} items`,
                        code: "ARRAY_TOO_LONG",
                    });
                    return;
                }

                sanitized[field] = value;
            }

            // Enum validation
            if (fieldSchema.enum && !fieldSchema.enum.includes(value)) {
                errors.push({
                    field,
                    message: `${field} must be one of: ${fieldSchema.enum.join(", ")}`,
                    code: "INVALID_ENUM_VALUE",
                });
                return;
            }

            // Custom validation
            if (fieldSchema.validate && typeof fieldSchema.validate === "function") {
                const customResult = fieldSchema.validate(value);
                if (customResult !== true) {
                    errors.push({
                        field,
                        message: customResult || `${field} validation failed`,
                        code: "CUSTOM_VALIDATION_FAILED",
                    });
                    return;
                }
            }

            // If no specific handling, just copy the value
            if (sanitized[field] === undefined) {
                sanitized[field] = value;
            }
        });

        return {
            isValid: errors.length === 0,
            errors,
            sanitized,
            summary: this.generateValidationSummary(errors, []),
        };
    }

    // Helper methods

    /**
     * Validate email format
     * @param {string} email - Email to validate
     * @returns {boolean} Is valid email
     */
    static isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    /**
     * Check if country is supported
     * @param {string} country - Country code
     * @returns {boolean} Is supported country
     */
    static isSupportedCountry(country) {
        const supportedCountries = [
            "IE",
            "US",
            "GB",
            "CA",
            "AU",
            "DE",
            "FR",
            "ES",
            "IT",
            "NL",
            "BE",
            "AT",
            "CH",
            "SE",
            "NO",
            "DK",
            "FI",
        ];
        return supportedCountries.includes(country.toUpperCase());
    }

    /**
     * Validate business type
     * @param {string} businessType - Business type
     * @returns {boolean} Is valid business type
     */
    static isValidBusinessType(businessType) {
        return ["individual", "company"].includes(businessType);
    }

    /**
     * Validate phone number format
     * @param {string} phone - Phone number
     * @returns {boolean} Is valid phone
     */
    static isValidPhone(phone) {
        const phoneRegex = /^\+?[1-9]\d{1,14}$/;
        return phoneRegex.test(phone);
    }

    /**
     * Generate validation summary
     * @param {Array} errors - Validation errors
     * @param {Array} warnings - Validation warnings
     * @returns {string} Summary message
     */
    static generateValidationSummary(errors, warnings) {
        if (errors.length === 0 && warnings.length === 0) {
            return "Validation passed successfully";
        }

        const parts = [];

        if (errors.length > 0) {
            parts.push(`${errors.length} error${errors.length > 1 ? "s" : ""} found`);
        }

        if (warnings.length > 0) {
            parts.push(`${warnings.length} warning${warnings.length > 1 ? "s" : ""} found`);
        }

        return parts.join(", ");
    }
}

module.exports = ConnectAccountValidator;

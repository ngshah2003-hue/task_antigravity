const moment = require("moment");
const crypto = require("crypto");

const stream = require("stream");

const fs = require("fs");
const Util = class {
    static getDate() {
        const d = new Date();

        return `${d.getFullYear()}-${this.addZero(d.getMonth() + 1)}-${this.addZero(
            d.getDate(),
        )} ${this.addZero(d.getHours())}:${this.addZero(d.getMinutes())}:${this.addZero(
            d.getSeconds(),
        )}`;
    }

    static getSystemDateTimeUTC = () => {
        return new Date(new Date().toUTCString());
    };

    static isValidVideoFile(fileOriginalname = "") {
        return fileOriginalname.toLocaleLowerCase().match(/\.(mp4|3gp|avi|webm|mov)$/) === undefined
            ? false
            : true;
    }

    static isValidPDFFile(fileOriginalname = "") {
        return fileOriginalname.toLocaleLowerCase().match(/\.(pdf)$/) === undefined ? false : true;
    }

    static isImageFile(fileOriginalName) {
        return fileOriginalName
        .toLocaleLowerCase()
        .match(/\.(jpg|jpeg|jpe|jif|jfif|jfi|png|bmp|webp|tiff|tif|dib|svg|svgz|heic|heif)$/) ===
            undefined
            ? false
            : true;
    }
    static isAudioFile(fileOriginalName) {
        return fileOriginalName.toLocaleLowerCase().match(/\.(mp3)$/) === undefined ? false : true;
    }
    static isExcelFile(fileOriginalName) {
        return fileOriginalName.toLocaleLowerCase().match(/\.(xlsx|xls)$/) === undefined
            ? false
            : true;
    }
    static getErrorMessage(mongooseException) {
        try {
            const mainJSONKeys = Object.keys(mongooseException.errors);

            if (mongooseException.errors[mainJSONKeys[0]].errors) {
                const jsonKeys = Object.keys(mongooseException.errors[mainJSONKeys[0]].errors);

                return {
                    error: mongooseException.errors[mainJSONKeys[0]].errors[jsonKeys[0]].properties
                        .message,
                };
            } else {
                return { error: mongooseException.errors[mainJSONKeys[0]].message };
            }
        } catch (e) {
            return { error: mongooseException.message };
        }
    }

    static getErrorMessageFromString(message) {
        return { error: message };
    }

    static calculateDistance = (coords1, coords2) => {
        const [lon1, lat1] = coords1;
        const [lon2, lat2] = coords2;

        const R = 6371;
        const dLat = ((lat2 - lat1) * Math.PI) / 180;
        const dLon = ((lon2 - lon1) * Math.PI) / 180;

        const a =
            Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos((lat1 * Math.PI) / 180) *
                Math.cos((lat2 * Math.PI) / 180) *
                Math.sin(dLon / 2) *
                Math.sin(dLon / 2);

        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        return R * c;
    };

    static getBaseURL() {
        let baseURL = process.env.HOST;

        if (Util.useProductionSettings() === false) {
            baseURL += `:${process.env.PORT}`;
        }

        return baseURL;
    }

    static useProductionSettings() {
        return Util.parseBoolean(process.env.isProd);
    }

    static parseBoolean(b) {
        return `${b}`.toLowerCase() === "true";
    }

    static checkIsBoolean(value) {
        return typeof value === "boolean" || value === "true" || value === "false";
    }

    static escapeRegex(textStr = "") {
        return textStr.replace(/[/\-\\^$*+?.()|[\]{}]/g, "\\$&");
    }

    static wrapWithRegexQry(textStr = "") {
        return new RegExp(Util.escapeRegex(textStr));
    }

    static generateRandomFileName(filename) {
        const ext = filename.split(".").pop();
        const random = Math.floor(Math.random() * 9000000000000000);
        const timestamp = new Date().getTime().toString();

        filename = `${timestamp}_${random}.${ext}`;

        return filename;
    }

    static tokenMaxAge() {
        return new Date("2099-12-31");
    }

    static removeTime(dateObj) {
        if (!dateObj) {
            return;
        }
        const year = dateObj.getUTCFullYear();
        let month = dateObj.getUTCMonth() + 1;
        let dt = dateObj.getUTCDate();

        if (dt < 10) {
            dt = `0${dt}`;
        }
        if (month < 10) {
            month = `0${month}`;
        }

        return `${year}-${month}-${dt}`;
    }

    static generateRandomPassword(length) {
        const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
        const upperCaseChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
        const lowerCaseChars = "abcdefghijklmnopqrstuvwxyz";
        const specialChars = "@$#";
        const numbers = "0123456789";

        const getRandomChar = (characters) =>
            characters.charAt(Math.floor(Math.random() * characters.length));
        let result = getRandomChar(upperCaseChars);

        result += getRandomChar(lowerCaseChars);
        result += getRandomChar(numbers);
        result += getRandomChar(specialChars);
        length = length - 4;

        for (let i = 0; i < length; i++) {
            result += getRandomChar(characters);
        }

        return result;
    }

    static generateRandomOTP(length) {
        let result = "";
        const characters = "0123456789";
        const charactersLength = characters.length;

        for (let i = 0; i < length; i++) {
            result += characters.charAt(Math.floor(Math.random() * charactersLength));
        }

        return result;
    }

    static addZero = (i) => {
        if (i < 10) {
            i = `0${i}`;
        }

        return i;
    };

    static getSystemDateUTC = () => {
        const currentDate = new Date(new Date().toUTCString());

        return `${currentDate.getFullYear()}-${this.addZero(
            currentDate.getMonth() + 1,
        )}-${this.addZero(currentDate.getDate())}`;
    };

    static getSystemDateTimeUTCRemove0 = () => {
        // return new Date(new Date().toUTCString());
        const date = new Date(new Date().toUTCString());

        // Set seconds and milliseconds to 0
        date.setSeconds(0, 0);

        return date.toISOString();
    };

    static getNext24HoursEndTimeUTC = () => {
        /*
         * const currentTime = new Date(new Date().toUTCString());
         * return new Date(currentTime.getTime() + 24 * 60 * 60 * 1000);
         */
        const currentTime = new Date(new Date().toUTCString());
        const next24Hours = new Date(currentTime.getTime() + 24 * 60 * 60 * 1000);

        // Set seconds and milliseconds to 0
        next24Hours.setSeconds(0, 0);

        return next24Hours.toISOString();
    };

    static getDateTimeMST = () =>
        new Date(new Date().toLocaleString("en-US", { timeZone: "America/Denver" }));

    static msToTime(duration) {
        console.log(duration);
        let minutes = Math.floor((duration / (1000 * 60)) % 60),
            hours = Math.floor((duration / (1000 * 60 * 60)) % 24);

        hours = hours < 10 ? `0${hours}` : hours;
        minutes = minutes < 10 ? `0${minutes}` : minutes;

        return `${hours}:${minutes}`;
    }

    static getFileContent(filePath) {
        let content = "";

        if (fs.existsSync(filePath)) {
            content = fs.readFileSync(filePath);
        }

        return content;
    }

    static isValidMobileNumber(v) {
        return v.length >= 7 && v.length <= 12;
    }

    static isValidName = (name) => {
        const regEx = /^[a-zA-Z0-9\s]{1,50}$/;

        return regEx.test(name);
    };

    static isValueDuplicate = (arr) => new Set(arr).size !== arr.length;

    static trimLeadingZeros(stringValue) {
        if (stringValue) {
            stringValue = stringValue.replace(/^0+/, "");
        }
        return stringValue;
    }

    static populateMissingDates = (dataObject, startDate, endDate) => {
        dataObject = dataObject.map((val) => ({
            ...val,
            createdAt: moment(val.createdAt).format("YYYY-MM-DD"),
        }));
        const startMonth = parseInt(moment(startDate).format("MM"));
        const endMonth = parseInt(moment(endDate).format("MM"));
        const startYear = parseInt(moment(endDate).format("YYYY"));
        const endYear = parseInt(moment(endDate).format("YYYY"));

        // console.log(startMonth,endMonth)
        if (startMonth === endMonth) {
            const allDates = Array.from(
                new Set(dataObject.map((entry) => moment(entry.createdAt).format("YYYY-MM-DD"))),
            );
            // Get the unique months from the dataObject
            const uniqueMonths = Array.from(
                new Set(
                    allDates.map((date) =>
                        moment(date).format("YYYY-MM-DD").toString().slice(0, 7),
                    ),
                ),
            );
            // console.log(parseInt(moment(endDate).format("D")))

            // Populate missing dates for each month in the dataObject with zeros
            uniqueMonths.forEach((month) => {
                const monthDates = allDates.filter((date) =>
                    moment(date.toString().startsWith(month)).format("YYYY-MM-DD"),
                );

                /*
                 * for (let i = parseInt(moment(startDate).format("D")); i <= parseInt(moment(endDate).format("D")); i++) {
                 *     const day = i < 10 ? `0${i}` : `${i}`
                 *     const date = `${startYear}-${startMonth}-${day}`
                 *     console.log("monthDates",monthDates,"date",date)
                 *     if (!monthDates.includes(date)) {
                 *     dataObject.push({createdAt: date,emojiId:0,title:""})
                 *     }
                 * }
                 */
                for (
                    let i = parseInt(moment(startDate).format("D"));
                    i <= parseInt(moment(endDate).format("D"));
                    i++
                ) {
                    const day = i < 10 ? `0${i}` : `${i}`;
                    const date = `${startYear}-${startMonth}-${day}`;

                    if (!monthDates.includes(moment(date).format("YYYY-MM-DD"))) {
                        dataObject.push({
                            createdAt: date,
                            emojiId: 0,
                            title: "",
                        });
                    }
                }
            });
        } else {
            const monthEnd = moment(startDate).endOf("month").format("YYYY-MM-DD");
            const monthStart = moment(endDate).startOf("month").format("YYYY-MM-DD");
            // console.log("monthEnd",monthEnd,"monthStart",monthStart)

            const allDates = Array.from(
                new Set(dataObject.map((entry) => moment(entry.createdAt).format("YYYY-MM-DD"))),
            );
            // Get the unique months from the dataObject
            const uniqueMonths = Array.from(
                new Set(
                    allDates.map((date) =>
                        moment(date).format("YYYY-MM-DD").toString().slice(0, 7),
                    ),
                ),
            );
            // console.log(parseInt(moment(endDate).format("D")))

            // Populate missing dates for each month in the dataObject with zeros
            uniqueMonths.forEach((month) => {
                const monthDates = allDates.filter((date) => date.toString().startsWith(month));
                /*
                 * for (let i = parseInt(moment(startDate).format("D")); i <= parseInt(moment(monthEnd).format("D")); i++) {
                 *     const day = i < 10 ? `0${i}` : `${i}`
                 *     const month = startMonth < 10 ? `0${startMonth}` : `${startMonth}`
                 */

                /*
                 *     const date = `${startYear}-${month}-${day}`
                 *     // console.log(`${month}-${day}`)
                 *     // console.log(date)
                 *     if (!monthDates.includes(date)) {
                 *         dataObject.push({createdAt: date,emojiId:0,title:""})
                 *         }
                 * }
                 */
                for (
                    let i = parseInt(moment(startDate).format("D"));
                    i <= parseInt(moment(monthEnd).format("D"));
                    i++
                ) {
                    const day = i < 10 ? `0${i}` : `${i}`;
                    const month = startMonth < 10 ? `0${startMonth}` : `${startMonth}`;
                    const date = `${startYear}-${month}-${day}`;

                    if (!monthDates.includes(moment(date).format("YYYY-MM-DD"))) {
                        dataObject.push({
                            createdAt: date,
                            emojiId: 0,
                            title: "",
                        });
                    }
                }
            });
            uniqueMonths.forEach((month) => {
                const monthDates = allDates.filter((date) => date.toString().startsWith(month));
                // console.log("dataObject",monthDates)

                /*
                 * for (let i = parseInt(moment(monthStart).format("D")); i <= parseInt(moment(endDate).format("D")); i++) {
                 *     const day = i < 10 ? `0${i}` : `${i}`
                 *     const month = endMonth < 10 ? `0${endMonth}` : `${endMonth}`
                 *     const date = `${endYear}-${month}-${day}`
                 */

                /*
                 *     if (!monthDates.includes(date.toString())) {
                 *         dataObject.push({createdAt: date,emojiId:0,title:""})
                 *         }
                 * }
                 */
                for (
                    let i = parseInt(moment(monthStart).format("D"));
                    i <= parseInt(moment(endDate).format("D"));
                    i++
                ) {
                    const day = i < 10 ? `0${i}` : `${i}`;
                    const month = endMonth < 10 ? `0${endMonth}` : `${endMonth}`;
                    const date = `${endYear}-${month}-${day}`;

                    if (!monthDates.includes(moment(date).format("YYYY-MM-DD"))) {
                        dataObject.push({
                            createdAt: date,
                            emojiId: 0,
                            title: "",
                        });
                    }
                }
            });
            // console.log("dataObject",dataObject)

            /*
             * uniqueMonths.forEach((month) => {
             *     const monthDates = allDates.filter((date) => moment(date.toString().startsWith(month)).format("YYYY-MM-DD"));
             *     for (let i = 1; i <= moment(month + '-01').daysInMonth(); i++) {
             *         const day = i < 10 ? `0${i}` : `${i}`;
             *         const date = `${month}-${day}`;
             *         if (!monthDates.includes(date)) {
             *             dataObject.push({ createdAt: date, emojiId: 0, title: "" });
             *         }
             *     }
             * });
             */
        }

        // Sort dataObject based on dates
        return dataObject;
    };

    static padValue(value, padCount = 4, padSymbol = "0") {
        return String(value).padStart(padCount, padSymbol);
    }

    static median(array) {
        if (array.length === 0) {
            return 0;
        }
        array.sort((a, b) => a - b);
        const mid = Math.floor(array.length / 2);

        if (array.length % 2 === 0) {
            return (array[mid - 1] + array[mid]) / 2;
        }

        return array[mid];
    }

    static heightIntoCm(feet, inch) {
        return feet * 30.48 + inch * 2.54;
    }

    static encrypt(text) {
        // let iv = crypto.randomBytes(16);
        const iv = Buffer.from(process.env.ENCRYPTION_IV, "utf-8"); // 16-byte IV
        const cipher = crypto.createCipheriv("aes-256-cbc", process.env.ENCRYPTION_KEY, iv);
        let encrypted = cipher.update(text, "utf8", "hex");

        encrypted += cipher.final("hex");

        return `${iv.toString("hex")}:${encrypted}`;
    }

    static decrypt(encryptedString) {
        const [ivHex, encryptedDataHex] = encryptedString.split(":");

        const encryptedData = Buffer.from(encryptedDataHex, "hex");
        const iv = Buffer.from(ivHex, "hex");
        const key = Buffer.from(process.env.ENCRYPTION_KEY, "utf-8");
        const decipher = crypto.createDecipheriv("aes-256-cbc", key, iv);
        let decrypted = decipher.update(encryptedData, null, "utf8");

        decrypted += decipher.final("utf8");

        return decrypted;
    }

    static getSubstrings = (string) => {
        string = string.toLowerCase();
        const stringArray = [];

        for (let i = 1; i <= string.length; i++) {
            stringArray.push(this.encrypt(string.slice(0, i)));
        }

        return stringArray;
    };

    static converttoCubicMeters = (heightCm = 0, widthCm = 0, lengthCm = 0) => {
        const volumeCm3 = heightCm * widthCm * lengthCm;
        return volumeCm3 / 1000000;
    };

    static isValidBTAddress(btAddress) {
        const regex = /^[0-9A-Fa-f]{2}(:[0-9A-Fa-f]{2}){5}$/;

        return regex.test(btAddress);
    }


    static convertDate(date) {
        const dateParts = date.split("-");
        const formattedDate = new Date(
            `${dateParts[2]}-${dateParts[1]}-${dateParts[0]}T00:00:00.000Z`,
        );
        return formattedDate;
    }

    static generateInviteCode = (type) => {
        const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
        const prefix = type === "birthPartner" ? "BP" : "FF";
        return (
            prefix +
            Array.from(
                { length: 6 },
                () => chars.charAt(Math.floor(Math.random() * chars.length)),
                "",
            )
        );
    };

    static generateMultipleInviteCodes = (type, count) => {
        return Array.from({ length: count }, () => this.generateInviteCode(type));
    };

    static generateRandomPassword = () => {
        const lowercase = "abcdefghijklmnopqrstuvwxyz";
        const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
        const numbers = "0123456789";
        const symbols = "@$!%*?&";

        let password = "";

        // Ensure at least one character from each category
        password += lowercase[Math.floor(Math.random() * lowercase.length)];
        password += uppercase[Math.floor(Math.random() * uppercase.length)];
        password += numbers[Math.floor(Math.random() * numbers.length)];
        password += symbols[Math.floor(Math.random() * symbols.length)];

        // Fill the rest with random characters from all categories
        const allChars = lowercase + uppercase + numbers + symbols;
        for (let i = 4; i < 12; i++) {
            password += allChars[Math.floor(Math.random() * allChars.length)];
        }

        // Shuffle the password
        return password
        .split("")
        .sort(() => Math.random() - 0.5)
        .join("");
    };

    static generateOTPCode = (digits = 6) => {
        const min = Math.pow(10, digits - 1);
        const max = Math.pow(10, digits) - 1;
        return Math.floor(min + Math.random() * (max - min + 1)).toString();
    };
};

module.exports = Util;

const Subscription = require("../models/subscription");
const { TableFields } = require("../../utils/constants");

const subscriptionPlans = [
    {
        [TableFields.title]: "Just Me",
        [TableFields.description]: "For the birthing person only",
        [TableFields.price]: 150,
        [TableFields.androidProductId]: "com.justpause.subscription.just_me",
        [TableFields.iOSProductId]: "com.justpause.subscription.just_me",
        [TableFields.maxBirthPartners]: 0,
        [TableFields.isPopular]: false,
    },
    {
        [TableFields.title]: "Me & One",
        [TableFields.description]: "Birthing person + 1 birth partner",
        [TableFields.price]: 199,
        [TableFields.androidProductId]: "com.justpause.subscription.me_and_one",
        [TableFields.iOSProductId]: "com.justpause.subscription.me_and_one",
        [TableFields.maxBirthPartners]: 1,
        [TableFields.isPopular]: true,
    },
    {
        [TableFields.title]: "Me & My Circle",
        [TableFields.description]: "Birthing person + 2 birth partners",
        [TableFields.price]: 249,
        [TableFields.androidProductId]: "com.justpause.subscription.me_and_circle",
        [TableFields.iOSProductId]: "com.justpause.subscription.me_and_circle",
        [TableFields.maxBirthPartners]: 2,
        [TableFields.isPopular]: false,
    },
];

const seedSubscriptions = async () => {
    const existingSubscriptions = await Subscription.find();

    if (existingSubscriptions && existingSubscriptions.length > 0) {
        return false;
    }

    await Subscription.insertMany(subscriptionPlans);
    return true;
};

module.exports = seedSubscriptions;

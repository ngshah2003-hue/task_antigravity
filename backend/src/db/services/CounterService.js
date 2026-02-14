const { TableFields, CounterSchemaType } = require("../../utils/constants");
const Util = require("../../utils/util");
const { CounterRoot } = require("../models/counter");

class CounterService {
    static consumeKeysDelivery = async (
        totalKeysToConsume = 1,
        type = CounterSchemaType.Delivery,
    ) => {
        const record = await CounterRoot.findOneAndUpdate(
            {
                [TableFields.type]: type,
            },
            [
                {
                    $set: {
                        [TableFields.value]: {
                            $sum: [
                                {
                                    $ifNull: ["$" + TableFields.value, 1],
                                },
                                totalKeysToConsume,
                            ],
                        },
                    },
                },
            ],
            {
                new: true,
                upsert: true,
                projection: { [TableFields.value]: 1, [TableFields.type]: 1 },
            },
        );
        let startValue = record[TableFields.value] - totalKeysToConsume;
        const keys = [];
        let mPrefix = "";
        switch (record[TableFields.type]) {
            case CounterSchemaType.Delivery:
                mPrefix = "D";
                break;
        }
        for (let i = 0; i < totalKeysToConsume; i++) {
            keys.push(mPrefix + Util.padValue(startValue + i));
        }
        return keys;
    };

    static async consumeSingleKeyFees(type = CounterSchemaType.Fees) {
        const generatedKeys = await CounterService.consumeKeysDelivery(1, type);
        return generatedKeys[0];
    }
}

module.exports = CounterService;

'use strict';
module.exports = (sequelize, DataTypes) => {
    const trialDays = sequelize.define('trialDays', {
        shopName: {
            type: DataTypes.STRING,
            primaryKey: true
        },
        trialDays: DataTypes.INTEGER
    }, { freezeTableName: true, timestamps: false });
    trialDays.associate = function (models) {
        // associations can be defined here
    };
    return trialDays;
};
//# sourceMappingURL=trialDays.js.map
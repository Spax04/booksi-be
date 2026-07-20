'use strict';
module.exports = (sequelize, DataTypes) => {
    const currencies = sequelize.define('currencies', {
        name: DataTypes.STRING,
        mark: DataTypes.STRING,
        code: DataTypes.STRING
    }, { timestamps: false });
    currencies.associate = function (models) {
        // associations can be defined here
    };
    return currencies;
};
//# sourceMappingURL=currencies.js.map
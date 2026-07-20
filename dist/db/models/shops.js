'use strict';
module.exports = (sequelize, DataTypes) => {
    const shops = sequelize.define('shops', {
        shopName: {
            type: DataTypes.STRING,
            primaryKey: true
        },
        createdAt: DataTypes.DATE,
        ownerName: DataTypes.STRING,
        ownerEmail: DataTypes.STRING,
        shopifyData: DataTypes.JSON,
        hasPOS: DataTypes.STRING,
        status: DataTypes.STRING,
        locationsData: DataTypes.JSON
    }, {});
    shops.associate = function (models) {
        // associations can be defined here
    };
    return shops;
};
//# sourceMappingURL=shops.js.map
'use strict';
module.exports = (sequelize, DataTypes) => {
    const positions = sequelize.define('positions', {
        shopName: {
            type: DataTypes.STRING,
            primaryKey: true
        },
        positions: DataTypes.JSON, // String[]
    }, { timestamps: false, freezeTableName: true });
    positions.associate = function (models) {
        // associations can be defined here
    };
    return positions;
};
//# sourceMappingURL=positions.js.map
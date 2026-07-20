'use strict';
module.exports = (sequelize, DataTypes) => {
    const lastLogin = sequelize.define('lastLogin', {
        shopName: {
            type: DataTypes.STRING,
            primaryKey: true
        },
        email: DataTypes.STRING,
        loginVia: DataTypes.STRING,
        loginDate: DataTypes.DATE,
    }, { timestamps: false, freezeTableName: true });
    lastLogin.associate = function (models) {
        // associations can be defined here
    };
    return lastLogin;
};
//# sourceMappingURL=lastLogin.js.map
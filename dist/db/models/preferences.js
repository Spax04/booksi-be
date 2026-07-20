'use strict';
module.exports = (sequelize, DataTypes) => {
    const preferences = sequelize.define('preferences', {
        shopName: {
            type: DataTypes.STRING,
            primaryKey: true
        },
        updatedAt: DataTypes.DATE,
        settings: DataTypes.JSONB,
        integrations: DataTypes.JSONB,
        employeePermissions: DataTypes.JSON,
        managerPermissions: DataTypes.JSON,
        adminPermissions: DataTypes.JSON,
    }, { timestamps: false, freezeTableName: true });
    preferences.associate = function (models) {
        // associations can be defined here
    };
    return preferences;
};
//# sourceMappingURL=preferences.js.map
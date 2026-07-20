'use strict';
module.exports = (sequelize, DataTypes) => {
    const uninstallWebhooks = sequelize.define('uninstallWebhooks', {
        shopName: {
            type: DataTypes.STRING,
            primaryKey: true
        },
        webhookId: DataTypes.STRING,
        subToken: DataTypes.STRING
    }, { freezeTableName: true, timestamps: false });
    uninstallWebhooks.associate = function (models) {
        // associations can be defined here
    };
    return uninstallWebhooks;
};
//# sourceMappingURL=uninstallWebhooks.js.map
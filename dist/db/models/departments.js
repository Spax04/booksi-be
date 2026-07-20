'use strict';
module.exports = (sequelize, DataTypes) => {
    const departments = sequelize.define('departments', {
        shopName: {
            type: DataTypes.STRING,
            primaryKey: true
        },
        departments: DataTypes.JSON, // [{name: string, color: string}]
    }, { timestamps: false, freezeTableName: true });
    departments.associate = function (models) {
        // associations can be defined here
    };
    return departments;
};
//# sourceMappingURL=departments.js.map
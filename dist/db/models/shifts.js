'use strict';
module.exports = (sequelize, DataTypes) => {
    const shifts = sequelize.define('shifts', {
        shopName: DataTypes.STRING,
        email: DataTypes.STRING,
        start: DataTypes.DATE,
        end: DataTypes.DATE,
        timezone: DataTypes.STRING,
        timeInSeconds: DataTypes.INTEGER,
        location: DataTypes.JSONB, // {name, id}
        breaks: DataTypes.JSON, // [{breakStart: <moment>, breakEnd: <moment>, breakTime: integer, breakIndex: integer}]
        breakTime: DataTypes.INTEGER,
        clockInVia: DataTypes.STRING,
    }, { timestamps: false, freezeTableName: true });
    shifts.associate = function (models) {
        // associations can be defined here
    };
    return shifts;
};
//# sourceMappingURL=shifts.js.map
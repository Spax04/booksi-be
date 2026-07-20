"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DashboardDao = void 0;
const Models = require('../db/models/');
class DashboardDao {
    async getAggregatedDataByShopName(shopName) {
        try {
            const aggregatedDataArray = await Models.aggregatedMonthlyData.findAll({ where: { shopName }, logging: false });
            const aggregatedMonthlyData = aggregatedDataArray.map((monthlyData) => this.parseDBData(monthlyData.dataValues));
            return { success: true, aggregatedMonthlyData };
        }
        catch (ex) {
            console.log('ERROR! DashboardDao - getAggregatedDataByShopName threw an exception', ex);
            return { success: false };
        }
    }
    async getAggregatedDataByShopNameAndMonthYears(shopName, monthsToGet) {
        try {
            const aggregatedDataArray = await Models.aggregatedMonthlyData.findAll({ where: { shopName, monthYear: monthsToGet }, logging: false });
            const aggregatedMonthlyData = aggregatedDataArray.map((monthlyData) => this.parseDBData(monthlyData.dataValues));
            return { success: true, aggregatedMonthlyData };
        }
        catch (ex) {
            console.log('ERROR! DashboardDao - getAggregatedDataByShopNameAndMonthYears threw an exception', ex);
            return { success: false };
        }
    }
    parseDBData(dbRecord) {
        return {
            monthYear: dbRecord.monthYear,
            monthName: dbRecord.monthName,
            year: dbRecord.year,
            monthStart: dbRecord.monthStart,
            monthEnd: dbRecord.monthEnd,
            sheets: {
                shifts: dbRecord.shifts,
                hoursWorked: dbRecord.hoursWorked,
                hoursCost: dbRecord.hoursCost,
                employeeCount: dbRecord.employeeCount
            },
            orders: {
                ordersCount: dbRecord.ordersCount,
                productsCount: dbRecord.productsCount,
                salesTotal: dbRecord.salesTotal,
                salesByLocationId: dbRecord.salesByLocationId,
                salesByEmployee: dbRecord.salesByEmployee
            },
            transactions: {
                positiveTransactionsCount: dbRecord.positiveTransactionsCount,
                negativeTransactionsCount: dbRecord.negativeTransactionsCount,
                saleTransactions: dbRecord.saleTransactions,
                refundTransactions: dbRecord.refundTransactions,
                subtotalTransactions: dbRecord.subtotalTransactions,
                incomeByPaymentMethod: dbRecord.incomeByPaymentMethod,
                incomeByCurrency: dbRecord.incomeByCurrency
            }
        };
    }
}
exports.DashboardDao = DashboardDao;
//# sourceMappingURL=DashboardDao.js.map
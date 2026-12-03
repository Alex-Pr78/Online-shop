const { User, Device, Order, Type } = require("../models/models");
const ApiError = require("../error/apiError");

class StatisticsController {
  async getAll(req, res, next) {
    try {
      const usersCount = await User.countDocuments();

      const stockByType = await Device.aggregate([
        {
          $lookup: {
            from: "types",
            localField: "type",
            foreignField: "_id",
            as: "typeInfo",
          },
        },
        { $unwind: "$typeInfo" },
        {
          $group: {
            _id: "$typeInfo.name",
            totalQuantity: { $sum: "$quantity" },
          },
        },
        { $sort: { totalQuantity: -1 } },
      ]);

      // Статистика продаж
      const orders = await Order.find().sort({ createdAt: -1 });
      const totalSales = orders.reduce((sum, order) => sum + order.total, 0);
      const ordersCount = orders.length;

      // Последние 10 заказов
      const recentOrders = orders.slice(0, 10).map((order) => ({
        id: order._id,
        total: order.total,
        createdAt: order.createdAt,
        itemsCount: order.items.reduce((sum, item) => sum + item.quantity, 0),
      }));

      res.json({
        usersCount,
        stockByType,
        totalSales,
        ordersCount,
        recentOrders,
      });
    } catch (error) {
      next(ApiError.badRequest(error.message));
    }
  }

  // Очистить все заказы
  async deleteAll(req, res, next) {
    try {
      await Order.deleteMany({});
      res.json({ message: "Статистика очищена" });
    } catch (error) {
      next(ApiError.badRequest(error.message));
    }
  }
}

module.exports = new StatisticsController();

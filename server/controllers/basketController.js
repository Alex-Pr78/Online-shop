const { Basket, BasketDevice, Device } = require("../models/models");
const ApiError = require("../error/apiError");

class BasketController {
  // Получить корзину
  async getOne(req, res, next) {
    try {
      const userId = req.userId;

      let basket = await Basket.findOne({ user: userId });

      if (!basket) {
        basket = await Basket.create({ user: userId });
      }

      const basketDevices = await BasketDevice.find({
        basket: basket._id,
      }).populate("device");

      const devices = await Promise.all(
        basketDevices.map(async (bd) => {
          const device = await Device.findById(bd.device)
            .populate("brand")
            .populate("type");
          return {
            ...device.toObject(),
            quantity: bd.quantity || 1,
            basketDeviceId: bd._id,
          };
        }),
      );

      res.json({ basket, devices });
    } catch (error) {
      next(ApiError.badRequest(error.message));
    }
  }

  // Добавить в корзину
  async add(req, res, next) {
    try {
      const userId = req.userId;

      const { deviceId } = req.body;

      let basket = await Basket.findOne({ user: userId });

      if (!basket) {
        basket = await Basket.create({ user: userId });
      }

      const existing = await BasketDevice.findOne({
        basket: basket._id,
        device: deviceId,
      });

      if (existing) {
        existing.quantity = (existing.quantity || 1) + 1;
        await existing.save();
      } else {
        await BasketDevice.create({
          basket: basket._id,
          device: deviceId,
          quantity: 1,
        });
      }

      res.json({ message: "Устройство добавлено в корзину" });
    } catch (error) {
      next(ApiError.badRequest(error.message));
    }
  }

  // Удалить устройство
  async remove(req, res, next) {
    try {
      const { basketDeviceId } = req.body;

      await BasketDevice.findByIdAndDelete(basketDeviceId);

      res.json({ message: "Устройство удалено из корзины" });
    } catch (error) {
      next(ApiError.badRequest(error.message));
    }
  }

  // Очистить корзину
  async clear(req, res, next) {
    try {
      const userId = req.userId;

      const basket = await Basket.findOne({ user: userId });

      if (basket) {
        await BasketDevice.deleteMany({ basket: basket._id });
      }

      res.json({ message: "Корзина очищена" });
    } catch (error) {
      next(ApiError.badRequest(error.message));
    }
  }

  // Оформить заказ
  async checkout(req, res, next) {
    try {
      const { Order } = require("../models/models");
      const userId = req.userId;

      const basket = await Basket.findOne({ user: userId });
      if (!basket) {
        return next(ApiError.badRequest("Корзина не найдена"));
      }

      const basketDevices = await BasketDevice.find({
        basket: basket._id,
      }).populate("device");

      if (basketDevices.length === 0) {
        return next(ApiError.badRequest("Корзина пуста"));
      }

      // Проверка и уменьшение количества на складе
      const orderItems = [];
      let total = 0;

      for (const bd of basketDevices) {
        const device = bd.device;
        if (!device || device.quantity < bd.quantity) {
          await BasketDevice.deleteMany({ basket: basket._id });
          return next(
            ApiError.badRequest(
              `Недостаточно товара: ${device?.name || "неизвестный"}. На складе: ${device?.quantity || 0} шт.`,
            ),
          );
        }
        
        // Сохраняем данные для заказа
        orderItems.push({
          device: device._id,
          quantity: bd.quantity,
          price: device.price,
        });
        total += device.price * bd.quantity;

        device.quantity -= bd.quantity;
        await device.save();
      }

      await Order.create({
        user: userId,
        items: orderItems,
        total,
      });

      await BasketDevice.deleteMany({ basket: basket._id });

      res.json({ message: "Заказ оформлен" });
    } catch (error) {
      next(ApiError.badRequest(error.message));
    }
  }
}

module.exports = new BasketController();

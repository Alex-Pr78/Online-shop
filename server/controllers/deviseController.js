const path = require("path");
const fs = require("fs").promises;
const jwt = require("jsonwebtoken");
const { Device, DeviceInfo } = require("../models/models");
const ApiError = require("../error/apiError");

class DeviceController {
  async create(req, res, next) {
    try {
      const token = req.headers.authorization?.split(" ")[1];
      if (!token) {
        return res.status(401).json({ message: "Не авторизован" });
      }
      const decoded = jwt.verify(token, process.env.SECRET_KEY);
      if (decoded.role !== 0) {
        return res.status(403).json({ message: "Нет доступа" });
      }

      const { name, price, brandId, typeId, info } = req.body;
      const img = req.file;

      if (!name) {
        return next(ApiError.badRequest("Введите название устройства"));
      }

      if (!img) {
        return next(ApiError.badRequest("Файл не загружен"));
      }

      const fileName = Date.now() + "-" + img.originalname;
      const filePath = path.resolve(__dirname, "..", "static", fileName);

      await fs.rename(img.path, filePath);

      const device = await Device.create({
        name,
        price: Number(price),
        originalPrice: Number(price),
        quantity: Number(req.body.quantity) || 0,
        brand: brandId,
        type: typeId,
        info: [],
        img: fileName,
      });

      if (info) {
        const parsed = JSON.parse(info);
        const createdInfos = await Promise.all(
          parsed.map((i) =>
            DeviceInfo.create({
              title: i.title,
              description: i.description,
              unit: i.unit,
              device: device._id,
            }),
          ),
        );

        device.info = createdInfos.map((info) => info._id);
        await device.save();
      }

      res.json(device);
    } catch (error) {
      next(ApiError.badRequest(error.message));
    }
  }

  async getAll(req, res) {
    try {
      const {
        brand,
        type,
        page = 1,
        limit = 9,
        name,
        sortPrice,
        sortRating,
      } = req.query;

      let filter = {};
      if (brand) filter.brand = brand;
      if (type) filter.type = type;
      if (name) filter.name = { $regex: name, $options: "i" };

      const skip = (parseInt(page) - 1) * parseInt(limit);

      const sortOptions = {};
      if (sortPrice === "asc") sortOptions.price = 1;
      if (sortPrice === "desc") sortOptions.price = -1;
      if (sortRating === "asc") sortOptions.rating = 1;
      if (sortRating === "desc") sortOptions.rating = -1;

      const devices = await Device.find(filter)
        .populate("brand")
        .populate("type")
        .populate("info")
        .sort(sortOptions)
        .skip(skip)
        .limit(parseInt(limit));

      const total = await Device.countDocuments(filter);

      res.json({
        devices,
        pages: Math.ceil(total / limit),
        page: parseInt(page),
        total,
      });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }

  async getOne(req, res) {
    try {
      const device = await Device.findById(req.params.id)
        .populate("brand")
        .populate("type")
        .populate("info");

      if (!device) {
        return res.status(404).json({ message: "Устройство не найдено" });
      }

      res.json(device);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }

  async delete(req, res, next) {
    try {
      const token = req.headers.authorization?.split(" ")[1];
      if (!token) {
        return res.status(401).json({ message: "Не авторизован" });
      }
      const decoded = jwt.verify(token, process.env.SECRET_KEY);
      if (decoded.role !== 0) {
        return res.status(403).json({ message: "Нет доступа" });
      }

      const { id } = req.params;

      const device = await Device.findByIdAndDelete(id);

      if (!device) {
        return res.status(404).json({ message: "Устройство не найдено" });
      }

      const imgPath = path.resolve(__dirname, "..", "static", device.img);

      try {
        await fs.unlink(imgPath);
      } catch (err) {
        console.log("Файл не найден, но устройство удалено:", err.message);
      }

      await DeviceInfo.deleteMany({ device: id });

      res.json({ message: "Устройство удалено" });
    } catch (error) {
      next(ApiError.badRequest(error.message));
    }
  }

  // Обновить устройство
  async update(req, res, next) {
    try {
      const token = req.headers.authorization?.split(" ")[1];
      if (!token) {
        return res.status(401).json({ message: "Не авторизован" });
      }
      const decoded = jwt.verify(token, process.env.SECRET_KEY);
      if (decoded.role !== 0) {
        return res.status(403).json({ message: "Нет доступа" });
      }

      const { id } = req.params;
      const { price, originalPrice, info, quantity } = req.body;

      const device = await Device.findById(id);
      if (!device) {
        return next(ApiError.badRequest("Устройство не найдено"));
      }

      // Если цена изменилась — сохраняем originalPrice
      if (price !== undefined && Number(price) !== device.price) {
        if (!device.originalPrice) {
          device.originalPrice = device.price; // Сохраняем старую цену
        }
        device.price = Number(price);
      }

      if (originalPrice !== undefined) {
        device.originalPrice = Number(originalPrice);
      }

      // Обновление свойств
      if (info) {
        const parsed = JSON.parse(info);
        await DeviceInfo.deleteMany({ device: id });
        const createdInfos = await Promise.all(
          parsed.map((i) =>
            DeviceInfo.create({
              title: i.title,
              description: i.description,
              unit: i.unit,
              device: id,
            }),
          ),
        );
        device.info = createdInfos.map((info) => info._id);
      }

      if (quantity !== undefined) {
        device.quantity = Number(quantity);
      }

      await device.save();

      const updatedDevice = await Device.findById(id)
        .populate("brand")
        .populate("type")
        .populate("info");

      res.json(updatedDevice);
    } catch (error) {
      next(ApiError.badRequest(error.message));
    }
  }
}

module.exports = new DeviceController();

const { Rating, Device } = require("../models/models");
const ApiError = require("../error/apiError");

class RatingController {
  async create(req, res, next) {
    try {
      const userId = req.user._id;
      const { deviceId, rate } = req.body;

      if (rate < 1 || rate > 5) {
        return next(ApiError.badRequest("от 1 до 5"));
      }

      const existing = await Rating.findOne({ user: userId, device: deviceId });
      
      if (existing) {
        return next(ApiError.badRequest("Вы уже голосовали за этот товар"));
      } else {
        await Rating.create({
          user: userId,
          device: deviceId,
          rate,
        });
      }
      
      // средний рейтинг устройства
      const ratings = await Rating.find({ device: deviceId });
      const sum = ratings.reduce((acc, r) => acc + r.rate, 0);
      const average = ratings.length > 0 ? sum / ratings.length : 0;
      
      await Device.findByIdAndUpdate(deviceId, { rating: parseFloat(average.toFixed(1)) });
      
      res.json({ message: "Рейтинг обновлён" });
    } catch (error) {
      next(ApiError.badRequest(error.message));
    }
  }

  async getOne(req, res, next) {
    try {
      const { deviceId } = req.params;
      
      const ratings = await Rating.find({ device: deviceId }).populate("user");
      
      if (ratings.length === 0) {
         return res.json({ rate: 0, count: 0, distribution: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 } });
      }
      
      const sum = ratings.reduce((acc, r) => acc + r.rate, 0);
      const average = sum / ratings.length;

      const distribution = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
      ratings.forEach(r => {
        distribution[r.rate] = (distribution[r.rate] || 0) + 1;
      });
      
      res.json({
        rate: parseFloat(average.toFixed(1)),
        count: ratings.length,
        distribution,
      });
    } catch (error) {
      next(ApiError.badRequest(error.message));
    }
  }
  
  
}

module.exports = new RatingController();
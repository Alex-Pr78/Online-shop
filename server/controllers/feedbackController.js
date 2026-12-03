const { Feedback, Device } = require("../models/models");
const ApiError = require("../error/apiError");

class FeedbackController {
  // Создать отзыв
  async create(req, res, next) {
    try {
      const userId = req.user._id;
      const { deviceId, content } = req.body;

      if (!content || !deviceId) {
        return next(ApiError.badRequest("Необходимо заполнить все поля"));
      }

      const existing = await Feedback.findOne({ user: userId, device: deviceId });
      if (existing) {
        return next(ApiError.badRequest("Вы уже оставили отзыв на этот товар"));
      }

      const feedback = await Feedback.create({
        user: userId,
        device: deviceId,
        content,
      });

      const populated = await Feedback.findById(feedback._id)
        .populate("user", "login")
        .populate("device", "name img");

      res.json(populated);
    } catch (error) {
      next(ApiError.badRequest(error.message));
    }
  }

  // Получить отзывы для устройства
  async getAll(req, res, next) {
    try {
      const { deviceId } = req.params;
      const feedbacks = await Feedback.find({ device: deviceId })
        .populate("user", "login")
        .sort({ createdAt: -1 });

      res.json(feedbacks);
    } catch (error) {
      next(ApiError.badRequest(error.message));
    }
  }

  // Получить отзывы пользователя
  async getByUser(req, res, next) {
    try {
      const userId = req.user._id;
      const feedbacks = await Feedback.find({ user: userId })
        .populate("user", "login")
        .populate("device", "name img")
        .sort({ createdAt: -1 });

      res.json(feedbacks);
    } catch (error) {
      next(ApiError.badRequest(error.message));
    }
  }

  // Удалить отзыв
  async delete(req, res, next) {
    try {
      const userId = req.user._id;
      const { id } = req.params;

      const feedback = await Feedback.findOne({ _id: id, user: userId });
      if (!feedback) {
        return next(ApiError.badRequest("Отзыв не найден или у вас нет прав"));
      }

      await Feedback.findByIdAndDelete(id);
      res.json({ message: "Отзыв удалён" });
    } catch (error) {
      next(ApiError.badRequest(error.message));
    }
  }
}

module.exports = new FeedbackController();
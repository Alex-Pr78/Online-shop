const ApiError = require("../error/apiError");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { User, Basket } = require("../models/models");

const generateJwt = (_id, email, role, login) => {
  return jwt.sign({ _id, email, role, login }, process.env.SECRET_KEY, {
    expiresIn: "24h",
  });
};

class UserController {
  async registration(req, res, next) {
    try {
      const { email, password, role, login } = req.body;

      if (!email || !password || !login) {
        return next(ApiError.badRequest("Некорректные данные"));
      }

      const candidateUser = await User.findOne({ login });
      if (candidateUser) {
        return next(
          ApiError.badRequest("Пользователь с таким логином уже существует"),
        );
      }

      const candidateEmail = await User.findOne({ email });
      if (candidateEmail) {
        return next(
          ApiError.badRequest("Пользователь с таким e-mail уже существует"),
        );
      }

      const hashPassword = await bcrypt.hash(password, 5);
      const user = await User.create({
        email,
        login,
        role,
        password: hashPassword,
      });

      await Basket.create({ user: user._id });

      const token = generateJwt(user._id, user.email, user.role, user.login);

      return res.json({ token });
    } catch (error) {
      next(ApiError.badRequest(error.message));
    }
  }

  async login(req, res, next) {
    try {
      const { email, password } = req.body;

      const user = await User.findOne({ email });
      if (!user) {
        return next(ApiError.badRequest("Пользователь не найден"));
      }

      const isValid = await bcrypt.compare(password, user.password);
      if (!isValid) {
        return next(ApiError.badRequest("Неверный пароль"));
      }

      const token = generateJwt(user._id, user.email, user.role, user.login);

      return res.json({ token });
    } catch (error) {
      next(ApiError.badRequest(error.message));
    }
  }

  async check(req, res, next) {
    try {
      const token = generateJwt(req.user._id, req.user.email, req.user.role, req.user.login);
      return res.json({ token });
    } catch (error) {
      next(ApiError.badRequest(error.message));
    }
  }
}

module.exports = new UserController();

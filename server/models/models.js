const mongoose = require("mongoose");
const roles = require("../constants/roles");

// UserSchema ==========

const UserSchema = mongoose.Schema(
  {
    login: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      unique: true,
    },
    role: {
      type: Number,
      default: roles.USER,
    },
  },
  { timestamps: true },
);

// FeedbackSchema ==========

const FeedbackSchema = mongoose.Schema(
  {
    content: {
      type: String,
      required: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    device: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Device",
      required: true,
    },
  },
  { timestamps: true },
);

// BasketSchema ==========

const BasketSchema = mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true },
);

// BasketDeviceSchema ==========

const BasketDeviceSchema = mongoose.Schema(
  {
    device: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Device",
      required: true,
    },
    basket: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Basket",
      required: true,
    },
    quantity: {
      type: Number,
      default: 1,
    },
  },
  { timestamps: true },
);

// DeviceSchema ==========

const DeviceSchema = mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    quantity: {
      type: Number,
      default: 0,
      min: 0,
    },
    originalPrice: {
      type: Number,
    },
    rating: {
      type: Number,
      default: 0,
    },
    img: {
      type: String,
      required: true,
    },
    type: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Type",
      required: true,
    },
    brand: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Brand",
      required: true,
    },
    info: {
      type: [mongoose.Schema.Types.ObjectId],
      ref: "DeviceInfo",
      default: [],
    },
  },
  { timestamps: true },
);

// BrandSchema ==========

const BrandSchema = mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
  },
  { timestamps: true },
);

// TypeSchema ==========

const TypeSchema = mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
  },
  { timestamps: true },
);

// RatingSchema ==========

const RatingSchema = mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    device: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Device",
      required: true,
    },
    rate: {
      type: Number,
      required: true,
    },
  },
  { timestamps: true },
);

// DeviceInfoSchema ==========

const DeviceInfoSchema = mongoose.Schema(
  {
    device: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Device",
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    unit: {
      type: String,
    },
  },
  { timestamps: true },
);

// BrandTypeSchema ==========

const BrandTypeSchema = mongoose.Schema(
  {
    brand: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Brand",
      required: true,
    },
    type: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Type",
      required: true,
    },
  },
  { timestamps: true },
);

// OrderSchema ==========

const OrderSchema = mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    items: [
      {
        device: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Device",
          required: true,
        },
        quantity: {
          type: Number,
          required: true,
        },
        price: {
          type: Number,
          required: true,
        },
      },
    ],
    total: {
      type: Number,
      required: true,
    },
  },
  { timestamps: true },
);

const Type = mongoose.model("Type", TypeSchema);
const Brand = mongoose.model("Brand", BrandSchema);
const Rating = mongoose.model("Rating", RatingSchema);
const BasketDevice = mongoose.model("BasketDevice", BasketDeviceSchema);
const Device = mongoose.model("Device", DeviceSchema);
const Basket = mongoose.model("Basket", BasketSchema);
const Feedback = mongoose.model("Feedback", FeedbackSchema);
const User = mongoose.model("User", UserSchema);
const DeviceInfo = mongoose.model("DeviceInfo", DeviceInfoSchema);
const BrandType = mongoose.model("BrandType", BrandTypeSchema);
const Order = mongoose.model("Order", OrderSchema);

module.exports = {
  User,
  Feedback,
  Basket,
  BasketDevice,
  DeviceInfo,
  BrandType,
  Device,
  Rating,
  Brand,
  Type,
  Order,
};

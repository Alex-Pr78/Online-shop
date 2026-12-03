import { makeAutoObservable } from "mobx";
import {
  getFeedbacks as fetchFeedbacks,
  createFeedback, deleteFeedback as deleteFeedbackAPI
} from "../http/deviceAPI";

export default class FeedbackStore {
  constructor() {
    this._feedbacks = [];
    this._loading = false;
    this._error = null;
    this._counts = {};
    makeAutoObservable(this);
  }

  setFeedbacks(feedbacks) {
    this._feedbacks = feedbacks;
  }

  setLoading(bool) {
    this._loading = bool;
  }

  setError(error) {
    this._error = error;
  }

  setFeedbackCount(deviceId, count) {
    this._counts[deviceId] = count;
  }

  // Загрузить отзывы
  async getFeedbacks(deviceId) {
    this.setLoading(true);
    try {
      const data = await fetchFeedbacks(deviceId);
      this.setFeedbacks(data);
      this.setFeedbackCount(deviceId, data.length);
    } catch (e) {
      this.setError(e.message);
    } finally {
      this.setLoading(false);
    }
  }

  // Добавить отзыв
  async addFeedback(deviceId, content) {
    try {
      const newFeedback = await createFeedback(deviceId, content);

      this.setFeedbacks([newFeedback, ...this._feedbacks]);
      const currentCount = this._counts[deviceId] || 0;
      this.setFeedbackCount(deviceId, currentCount + 1);
      return newFeedback;
    } catch (e) {
      this.setError(e.message);
      throw e;
    }
  }

  // Удалить отзыв
  async deleteFeedback(id) {
    try {
      await deleteFeedbackAPI(id);
      
      this.setFeedbacks(this._feedbacks.filter((f) => f._id !== id));
    } catch (e) {
      this.setError(e.message);
      throw e;
    }
  }

  async loadFeedbackCounts(deviceIds) {
    const promises = deviceIds.map(async (deviceId) => {
      try {
        const data = await fetchFeedbacks(deviceId);
        this.setFeedbackCount(deviceId, data.length);
      } catch (e) {
        console.error(`Ошибка загрузки отзывов для ${deviceId}:`, e);
      }
    });
    await Promise.all(promises);
  }

  getFeedbackCount(deviceId) {
    return this._counts[deviceId] || 0;
  }

  clearFeedbacks() {
    this._feedbacks = [];
  }

  get feedbacks() {
    return this._feedbacks;
  }

  get loading() {
    return this._loading;
  }

  get error() {
    return this._error;
  }
}

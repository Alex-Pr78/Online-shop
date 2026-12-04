import { makeAutoObservable } from "mobx";

export default class BasketStore {
  constructor() {
    this._items = [];
    this._totalCount = 0;
    this._total = 0;
    makeAutoObservable(this);
  }

  setBasket(data) {
    this._items = data.devices || [];
    this._totalCount = this._items.length;
    this._total = this._items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }

  setItems(items) {
    this._items = items;
    this._totalCount = items.length;
    this._total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }

  setTotalCount(count) {
    this._totalCount = count;
  }

  addItem(item) {
    this._items.push(item);
    this._totalCount += 1;
    this._total += item.price;
  }

  removeItem(index) {
    this._items.splice(index, 1);
    this._totalCount -= 1;
  }

  clear() {
    this._items = [];
    this._totalCount = 0;
    this._total = 0;
  }

  get items() {
    return this._items;
  }

  get totalCount() {
    return this._totalCount;
  }

  get total() {
    return this._total;
  }
}

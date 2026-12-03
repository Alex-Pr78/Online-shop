import { makeAutoObservable } from "mobx";

export default class BasketStore {
  constructor() {
    this._items = [];
    this._totalCount = 0;
    makeAutoObservable(this);
  }

  setItems(items) {
    this._items = items;
  }

  setTotalCount(count) {
    this._totalCount = count;
  }

  addItem(item) {
    this._items.push(item);
  }

  removeItem(index) {
    this._items.splice(index, 1);
  }

  clear() {
    this._items = [];
  }

  get items() {
    return this._items;
  }

  get totalCount() {
    return this._totalCount;
  }
}
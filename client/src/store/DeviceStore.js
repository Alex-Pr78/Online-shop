import { makeAutoObservable } from "mobx";

export default class DeviceStore {
  constructor() {
    this._types = []
    this._brands = []
    this._devices= [];
    this._selectedType = null;
    this._selectedBrand = null;
    this._page = 1
    this._totalCount = 0
    this._limit = 9
    this._searchTerm = "";
    this._sortPrice = null;
    this._sortRating = null;
    makeAutoObservable(this)
  }

  setTypes(types) {
    this._types = types.map(t => ({
      ...t,
      id: t._id,
    }));
  }
  setBrands(brands) {
    this._brands = brands.map(b => ({
      ...b,
      id: b._id,
    }));
  }
  setDevices(devices) {
  this._devices = devices.map(d => ({
    ...d,
    id: d._id,
    brandId: d.brand?._id || d.brand,
    typeId: d.type?._id || d.type,
  }));
}
  setSelectedType(type) {
    this._selectedType = type;
  }
  setSelectedBrand(brand) {
    this._selectedBrand = brand;
  }
  setPage(page) {
    this._page = page;
  }
  setTotalCount(count) {
    this._totalCount = count;
  }
  setSearchTerm(term) {
    this._searchTerm = term;
  }
  setSortPrice(sort) {
    this._sortPrice = sort;
  }
  setSortRating(sort) {
    this._sortRating = sort;
  }

  get types() {
    return this._types;
  }
  get brands() {
    return this._brands;
  }
  get devices() {
    return this._devices;
  }
  get selectedType() {
    return this._selectedType;
  }
  get selectedBrand() {
    return this._selectedBrand;
  }
  get totalCount() {
    return this._totalCount;
  }
  get page() {
    return this._page;
  }
  get limit() {
    return this._limit;
  }
  get searchTerm() {
    return this._searchTerm;
  }
  get sortPrice() {
    return this._sortPrice;
  }
  get sortRating() {
    return this._sortRating;
  }
}
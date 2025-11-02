import {BehaviorSubject} from 'rxjs';
import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root'
})
export class ShopingCardService {

  public Products = [];
  newShop: BehaviorSubject<number>;
  constructor(@Inject(PLATFORM_ID) private platformId: object) {
    this.newShop = new BehaviorSubject<number>(0);
  }

  AddService(object) {
    this.Products = this.getStoreValue();
    for (let i = 0; i < this.Products.length; i++ ) {
      if (this.Products[i].id === object.id) {
        this.Products.splice(i, 1);
      }
    }
    this.Products.push(object);
    localStorage.setItem('ProductId', JSON.stringify(this.Products));
  }

  getServices() {
    return this.Products = this.getStoreValue();
  }

  emitMessageNumber(counts) {
    return this.newShop.next(counts);
  }

  newMessageNumber() {
    return this.newShop;
  }
  getStoreValue() {
    if (isPlatformBrowser(this.platformId)) { // for SSR
      return JSON.parse(localStorage.getItem('ProductId')) || [];
    }
  }
}

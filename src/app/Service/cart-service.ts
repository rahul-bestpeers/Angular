import { Service } from '@angular/core';
import { Component, signal, WritableSignal, computed, effect } from '@angular/core';

@Service()
export class CartService {
  price = signal(100);
  quantity = signal(100);
  private notificatioCount = signal(5);

  readonly_notificationCount = this.notificatioCount.asReadonly();
  readOnly_quantity = this.quantity.asReadonly();

  total = computed(() => {
    return this.price() * this.quantity();
  });

  constructor() {
    effect(() => {
      console.log('CartService effect run');
      localStorage.setItem('cart-total', this.total().toString());
    });
  }

  increaseQuantity() {
    this.quantity.update((q) => q + 1);
  }

  changePrice(price: number) {
    this.price.set(price);
  }
}

import { Component, inject, signal } from '@angular/core';
import { Child } from '../child/child';
import { CartService } from '../../service/cart-service';

@Component({
  imports: [Child],
  selector: 'app-parent',
  styleUrl: './parent.css',
  templateUrl: './parent.html',
})
export class Parent {
  // ! signal and service
  cartService = inject(CartService)
  // ! input api
  userName_p = 'Data from Parent to Child';

  // ! model api
  quantity_p = signal(1);

  // ! output api
  handleSaved() {
    console.log('saved called from child');
  }

  handleSelected(e: string) {
    console.log('emitted data from child is -', e);
  }
}

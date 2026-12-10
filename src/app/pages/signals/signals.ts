import { Component,signal, WritableSignal, computed, effect, inject } from '@angular/core';
import { CartService } from '../../Service/cart-service';

@Component({
  imports: [],
  selector: 'app-signals',
  styleUrl: './signals.css',
  templateUrl: './signals.html',
})
export class Signals {
  cartService = inject(CartService);

  // count: WritableSignal<number> = signal(0);
  // bydefault is writable only so no need to write above
  // console.log(this.integerSig()) // to get the value the signal call with the same name as method
  integerSig = signal(0); // it can be number,string,boolean,object,array
  arraySig = signal<string[]>(['rahul', 'soni']);
  objSig = signal({ name: 'rahul', surname: 'soni' });

// readonly cannot be change but if the value of integerSig is change then
//  it will automatically reflect in readonlyIntergerSig.
  readOnlyInt = this.integerSig.asReadonly()

  // price = signal(100)
  // quantity = signal(100)
  isDiscountApplied = signal(true)

  //computed signal
  // ! computed automatically track all the signal which are used inside the computed so here
  // ! isDiscountApplied, quantity, price are being tracked
  // total = computed(()=>{
  //   if(this.isDiscountApplied()){
  //     return this.price() * this.quantity() * 0.9
  //   }
  //   return this.price() * this.quantity()
  // })

  theme = signal('light')
  constructor(){
    // 
    effect(()=>{
      console.log('effect run')
      localStorage.setItem('theme', this.theme())
    })
  }

  //set = to change to any new value
  reset() {
    this.integerSig.set(0);
    // this.price.set(100)
    // this.quantity.set(10)
    this.theme.set('dark')
  }

  //update = to change to any new value by taking ref of older value just like callback fn in react setstate
  increment() {
    this.integerSig.update((v) => v + 1);
    // this.price.update((v) => v + 1);

  }

  decrement() {
    this.integerSig.update((v) => v - 1);
    // this.quantity.update((v) => v - 1);
  }

  changeDiscount() {
    this.isDiscountApplied.update((v) => !v);
  }

  changeTheme() {
    this.theme.update((v) => v=='dark' ? 'light' : 'dark');
  }
}

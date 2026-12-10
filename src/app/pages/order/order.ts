import { Component, signal, WritableSignal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-order',
  styleUrl: './order.css',
  templateUrl: './order.html',
})
export class Order {
  // count: WritableSignal<number> = signal(0);
  // bydefault is writable only so no need to write above
  integerSig = signal(0); // it can be number,string,boolean,object,array
  arraySig = signal<string[]>(['rahul', 'soni']);
  objSig = signal({ name: 'rahul', surname: 'soni' });

  // console.log(this.integerSig()) // to get the value the signal call with the same name as method

  //set = to change to any new value
  setCount(){
    this.integerSig.set(100)
  }

  //update = to change to any new value by taking ref of older value just like callback fn in react setstate
  updateCount(){
    this.integerSig.update((v)=>v+1)
  }
}

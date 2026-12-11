import { Component, input, model, output } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-child',
  styleUrl: './child.css',
  templateUrl: './child.html',
})
export class Child {
  //! 1. input api
  // userName_c = input(''); //! here if parent value is missing then default will become empty string
  userName_c = input.required<string>(); // !to make it required from parent only then do this

  constructor() {
    // below action cannot be done valueis immutable.
    // this.userName_c.set("abc")
  }

  //! 2. output api

  saved_c = output();
  selectedUser_c = output<string>();

  //! 3. model api
  quantity_c = model(1);

  onSave() {
    this.saved_c.emit();
  }

  onSelect() {
    this.selectedUser_c.emit('John Doe');
  }

  increment() {
    // this.quantity.set(4);
    this.quantity_c.update((q) => ++q);
  }
}

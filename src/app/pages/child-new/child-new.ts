import { Component, input, output, model } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-child-new',
  styleUrl: './child-new.css',
  templateUrl: './child-new.html',
})
export class ChildNew {
  userName_input_c = input<string>('');
  quantity_input_c = input<number>(0); // no need to pass default if required is used

  name_change_c = output<string>();
  quantity_change_c = output<number>();

  changeUsername_c() {
    // this.name_change_c.emit(this.userName_c = "Raj Soni")
  }
  changeQuantity_c() {
    this.quantity_change_c.emit(this.quantity_input_c() + 1);
  }

  quantity_value_c = model<number>(1);

  increase_quantity_value_c() {
    this.quantity_value_c.update((q) => q+1);
  }

  descrease_quantity_value_c() {
    this.quantity_value_c.update((q) => q-1);
  }
}

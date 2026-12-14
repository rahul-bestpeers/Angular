import { Component, viewChild } from '@angular/core';
import { ChildNew } from '../child-new/child-new';

@Component({
  imports: [ChildNew],
  selector: 'app-parent-new',
  styleUrl: './parent-new.css',
  templateUrl: './parent-new.html',
})
export class ParentNew {
  userName_input_p = 'Rahul Soni';
  quantity_input_p = 1;

  quantity_output_p2 = 1;

  changeUsername_c() {
    // this.name_change_c.emit(this.userName_c = "Raj Soni")
  }
  changeQuantity_p(value:number) {
    this.quantity_output_p2 = value
  }

  childRef = viewChild.required(ChildNew)
  
  changeMessage(){
    this.childRef().changeMsg()
  }
  resetMessage(){
    this.childRef().resetMsg()
  }
}

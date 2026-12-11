import { Component, signal } from '@angular/core';
import { Child } from '../child/child';

@Component({
  imports: [Child],
  selector: 'app-parent',
  styleUrl: './parent.css',
  templateUrl: './parent.html',
})
export class Parent {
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
